import { zodResolver } from "@hookform/resolvers/zod"
import { useEffect } from "react"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { Input, InputSelect, Modal } from "../../../components"
import { Parcours } from "../hooks/useParcoursProvider"
export type PartialParcours = Omit<Parcours, "id"> | Parcours

type Props = {
  isOpen: boolean
  onSubmit: (parcours: PartialParcours) => void
  onClose: () => void
  initialValue?: PartialParcours
}

const schema = z.object({
  nomParcours: z.string().min(1, { message: "Le nom du parcours est requis" }),
  anneeFormation: z
    .number()
    .int()
    .min(1, {
      message: "Doit être premier ou deuxième année",
    })
    .max(2, {
      message: "Doit être premier ou deuxième année",
    }),
})

export const ParcoursModalForm: React.FC<Props> = ({
  isOpen,
  onClose,
  onSubmit,
  initialValue,
}) => {
  const { handleSubmit, control, reset } = useForm<PartialParcours>({
    resolver: zodResolver(schema),
    defaultValues: initialValue ?? { anneeFormation: 1, nomParcours: "" },
  })

  useEffect(() => {
    if (initialValue) {
      reset(initialValue)
    }
  }, [initialValue])

  return (
    <Modal
      isOpen={isOpen}
      onClose={() => {
        onClose()
      }}
    >
      <h2 className="text-xl font-bold mb-4">Ajouter un parcours</h2>
      <form onSubmit={handleSubmit(onSubmit)}>
        <Input
          label="Nom du parcours"
          control={control}
          name="nomParcours"
          type="string"
        />

        <InputSelect
          label="Année"
          options={[
            { value: "1", label: "1ère année" },
            { value: "2", label: "2ème année" },
          ]}
          control={control}
          name="anneeFormation"
        />

        <div className="flex justify-end mt-4">
          <button
            type="submit"
            className="bg-blue-500 p-2 rounded-lg text-white"
          >
            Enregistrer
          </button>
        </div>
      </form>
    </Modal>
  )
}
