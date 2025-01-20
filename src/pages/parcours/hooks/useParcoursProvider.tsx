const API_URL = "http://localhost:3000"

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"

export type Parcours = {
  id: string
  nomParcours: string
  anneeFormation: number
}

export const useCreateParcours = () => {
  type Input = {
    nomParcours: string
    anneeFormation: number
  }

  const queryClient = useQueryClient()

  const createParcours = async ({
    nomParcours,
    anneeFormation,
  }: Input): Promise<Parcours> => {
    const response = await fetch(`${API_URL}/parcours`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ nomParcours, anneeFormation }),
    })

    if (!response.ok) {
      throw new Error("Failed to create parcours")
    }

    return response.json()
  }

  return useMutation<Parcours, Error, Input>({
    mutationFn: createParcours,
    onMutate: async (newParcours) => {
      await queryClient.cancelQueries({
        queryKey: ["parcours"],
      })

      const previousParcours = queryClient.getQueryData<Parcours[]>([
        "parcours",
      ])

      const optimisticParcours = {
        id: Date.now().toString(),
        ...newParcours,
      }
      queryClient.setQueryData<Parcours[]>(["parcours"], (old) => {
        return [...(old || []), optimisticParcours]
      })

      return { previousParcours }
    },
  })
}

export const useListParcours = () => {
  const fetchParcours = async (): Promise<Parcours[]> => {
    const response = await fetch(`${API_URL}/parcours`)

    if (!response.ok) {
      throw new Error("Failed to fetch parcours")
    }

    return response.json()
  }

  return useQuery<Parcours[], Error>({
    queryKey: ["parcours"],
    queryFn: fetchParcours,
  })
}

export const useUpdateParcours = () => {
  type Input = {
    id: string
    nomParcours?: string
    anneeFormation: number
  }

  const queryClient = useQueryClient()

  const updateParcours = async ({
    id,
    nomParcours,
    anneeFormation,
  }: Input): Promise<Parcours> => {
    const response = await fetch(`${API_URL}/parcours/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ nomParcours, anneeFormation }),
    })

    if (!response.ok) {
      throw new Error("Failed to update parcours")
    }

    return response.json()
  }

  return useMutation<Parcours, Error, Input>({
    mutationFn: updateParcours,
    onMutate: async (updatedParcours) => {
      const previousParcours = queryClient.getQueryData<Parcours[]>([
        "parcours",
      ])

      queryClient.setQueryData<Parcours[]>(["parcours"], (old) => {
        return (old || []).map((parcours) =>
          parcours.id === updatedParcours.id
            ? { ...parcours, ...updatedParcours }
            : parcours
        )
      })

      return { previousParcours }
    },
  })
}

export const useDeleteParcours = () => {
  type Input = {
    id: string
  }

  const deleteParcours = async ({ id }: Input): Promise<{ id: string }> => {
    const response = await fetch(`${API_URL}/parcours/${id}`, {
      method: "DELETE",
    })

    if (!response.ok) {
      throw new Error("Failed to delete parcours")
    }

    return { id }
  }

  const queryClient = useQueryClient()

  return useMutation<{ id: string }, Error, Input>({
    mutationFn: deleteParcours,
    onMutate: ({ id }) => {
      queryClient.setQueryData<Parcours[]>(["parcours"], (old) => {
        if (!old) return []
        return old.filter((p) => p.id !== id)
      })
    },
  })
}
