const API_URL = "http://localhost:3000";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export type Ues = {
  id: string;
  nomUes: string;
};

export const useCreateUes = () => {
  type Input = {
    nomUes: string;
  };

  const queryClient = useQueryClient();

  const createUes = async ({ nomUes }: Input): Promise<Ues> => {
    const response = await fetch(`${API_URL}/ues`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ nomUes }),
    });

    if (!response.ok) {
      throw new Error("Failed to create ues");
    }

    return response.json();
  };

  return useMutation<Ues, Error, Input>({
    mutationFn: createUes,
    onMutate: async (newUes) => {
      await queryClient.cancelQueries({
        queryKey: ["ues"],
      });

      const previousUes = queryClient.getQueryData<Ues[]>(["ues"]);

      const optimisticUes = {
        id: Date.now().toString(),
        ...newUes,
      };
      queryClient.setQueryData<Ues[]>(["ues"], (old) => {
        return [...(old || []), optimisticUes];
      });

      return { previousUes };
    },
    onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ["ues"] });
      }
  });
};

export const useListUes = () => {
  const fetchUes = async (): Promise<Ues[]> => {
    const response = await fetch(`${API_URL}/ues`);

    if (!response.ok) {
      throw new Error("Failed to fetch ues");
    }

    return response.json();
  };

  return useQuery<Ues[], Error>({
    queryKey: ["ues"],
    queryFn: fetchUes,
  });
};

export const useUpdateUes = () => {
  type Input = {
    id: string;
    nomUes?: string;
  };

  const queryClient = useQueryClient();

  const updateUes = async ({ id, nomUes }: Input): Promise<Ues> => {
    const response = await fetch(`${API_URL}/ues/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ nomUes }),
    });

    if (!response.ok) {
      throw new Error("Failed to update ues");
    }

    return response.json();
  };

  return useMutation<Ues, Error, Input>({
    mutationFn: updateUes,
    onMutate: async (updatedUes) => {
      const previousUes = queryClient.getQueryData<Ues[]>(["ues"]);

      queryClient.setQueryData<Ues[]>(["ues"], (old) => {
        return (old || []).map((ues) =>
          ues.id === updatedUes.id ? { ...ues, ...updatedUes } : ues
        );
      });

      return { previousUes };
    },
    onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ["ues"] });
      }
  });
};

export const useDeleteUes = () => {
  type Input = {
    id: string;
  };

  const deleteUes = async ({ id }: Input): Promise<{ id: string }> => {
    const response = await fetch(`${API_URL}/ues/${id}`, {
      method: "DELETE",
    });

    if (!response.ok) {
      throw new Error("Failed to delete ues");
    }

    return { id };
  };

  const queryClient = useQueryClient();

  return useMutation<{ id: string }, Error, Input>({
    mutationFn: deleteUes,
    onMutate: ({ id }) => {
      queryClient.setQueryData<Ues[]>(["ues"], (old) => {
        if (!old) return [];
        return old.filter((p) => p.id !== id);
      });
    },
    onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ["ues"] });
      }
  });
};