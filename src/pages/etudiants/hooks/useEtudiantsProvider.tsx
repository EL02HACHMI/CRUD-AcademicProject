import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

const API_URL = "http://localhost:3000";

export type Etudiant = {
  id: string;
  nom: string;
  prenom: string;
  email: string;
  dateNaissance: string;
};


export const useCreateEtudiant = () => {
  type Input = Omit<Etudiant, "id">;

  const queryClient = useQueryClient();

  const createEtudiant = async (etudiant: Input): Promise<Etudiant> => {
    const response = await fetch(`${API_URL}/etudiants`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(etudiant),
    });

    if (!response.ok) {
      throw new Error("Failed to create etudiant");
    }

    return response.json();
  };

  return useMutation<Etudiant, Error, Input>({
    mutationFn: createEtudiant,
    onMutate: async (newEtudiant) => {
      await queryClient.cancelQueries({ queryKey: ["etudiants"] });

      const previousEtudiants = queryClient.getQueryData<Etudiant[]>(["etudiants"]);

      const optimisticEtudiant = {
        id: Date.now().toString(),
        ...newEtudiant,
      };
      queryClient.setQueryData<Etudiant[]>(["etudiants"], (old) => {
        return [...(old || []), optimisticEtudiant];
      });

      return { previousEtudiants };
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["etudiants"] });
    }
  });
};


export const useListEtudiants = () => {
  const fetchEtudiants = async (): Promise<Etudiant[]> => {
    const response = await fetch(`${API_URL}/etudiants`);

    if (!response.ok) {
      throw new Error("Failed to fetch etudiants");
    }

    return response.json();
  };

  return useQuery<Etudiant[], Error>({
    queryKey: ["etudiants"],
    queryFn: fetchEtudiants,
  });
};


export const useUpdateEtudiant = () => {
  type Input = Etudiant;

  const queryClient = useQueryClient();

  const updateEtudiant = async (etudiant: Input): Promise<Etudiant> => {
    const response = await fetch(`${API_URL}/etudiants/${etudiant.id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(etudiant),
    });

    if (!response.ok) {
      throw new Error("Failed to update etudiant");
    }

    return response.json();
  };

  return useMutation<Etudiant, Error, Input>({
    mutationFn: updateEtudiant,
    onMutate: async (updatedEtudiant) => {
       const previousEtudiants = queryClient.getQueryData<Etudiant[]>(["etudiants"]);
      
       queryClient.setQueryData<Etudiant[]>(["etudiants"], (old) => {
        return (old || []).map((etudiant) =>
          etudiant.id === updatedEtudiant.id ? { ...etudiant, ...updatedEtudiant } : etudiant
        );
      });
      return { previousEtudiants };
    },
     onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["etudiants"] });
    }
  });
};


export const useDeleteEtudiant = () => {
    type Input = {
        id: string;
    };

    const deleteEtudiant = async ({ id }: Input): Promise<{ id: string }> => {
        const response = await fetch(`${API_URL}/etudiants/${id}`, {
            method: "DELETE",
        });

        if (!response.ok) {
            throw new Error("Failed to delete etudiant");
        }

        return { id };
    };

    const queryClient = useQueryClient();

    return useMutation<{ id: string }, Error, Input>({
        mutationFn: deleteEtudiant,
        onMutate: ({ id }) => {
            queryClient.setQueryData<Etudiant[]>(["etudiants"], (old) => {
                if (!old) return [];
                return old.filter((etudiant) => etudiant.id !== id);
            });
        },
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: ["etudiants"] });
        }
    });
};