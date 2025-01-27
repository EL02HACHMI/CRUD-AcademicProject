import { zodResolver } from "@hookform/resolvers/zod"
import { useEffect } from "react"
import { useForm } from "react-hook-form"
import { z } from "zod"
import {
  Input,
  Modal,
  ModalTitle,
  ModalFooter,
  Button,
} from "../../../../components"
import { Ues } from "../../hooks"

export type PartialUes = Partial<Omit<Ues, "id">> | Ues

type Props = {
  isOpen: boolean
  onSubmit: (ues: PartialUes) => void
  onClose: () => void
  initialValue?: PartialUes
}

const schema = z.object({
  nomUes: z.string().min(1, { message: "Le nom de l'UE est requis" }),
})

export const UesModalForm: React.FC<Props> = ({
  isOpen,
  onClose,
  onSubmit,
  initialValue,
}) => {
  const { handleSubmit, control, reset } = useForm<PartialUes>({
    resolver: zodResolver(schema),
    defaultValues: { nomUes: "" },
  })

  useEffect(() => {
    if (initialValue) {
      reset(initialValue)
    } else {
      reset({ nomUes: "" })
    }
  }, [initialValue, reset, isOpen])

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <ModalTitle>Ajouter une UE</ModalTitle>
      <form onSubmit={handleSubmit(onSubmit)}>
        <Input
          label="Nom de l'UE"
          control={control}
          name="nomUes"
          type="text"
        />
        <ModalFooter>
          <Button type="submit">Enregistrer</Button>
        </ModalFooter>
      </form>
    </Modal>
  )
}
