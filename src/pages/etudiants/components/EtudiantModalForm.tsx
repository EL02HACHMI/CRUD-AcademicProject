import { zodResolver } from "@hookform/resolvers/zod"
import { useEffect } from "react"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { Modal, ModalTitle, ModalFooter } from "../../../components"
import { Button, Input } from "../../../components"
import { Etudiant } from "../hooks/useEtudiantsProvider"

export type PartialEtudiant = Partial<Omit<Etudiant, "id">> | Etudiant

type Props = {
  isOpen: boolean
  onSubmit: (etudiant: PartialEtudiant) => void
  onClose: () => void
  initialValue?: PartialEtudiant
}

const schema = z.object({
  nom: z.string().min(1, { message: "Le nom de l'étudiant est requis" }),
  prenom: z.string().min(1, { message: "Le prénom de l'étudiant est requis" }),
  email: z.string().email({ message: "L'email de l'étudiant est requis" }),
  dateNaissance: z
    .string()
    .min(1, { message: "La date de naissance de l'étudiant est requis" }),
})

export const EtudiantModalForm: React.FC<Props> = ({
  isOpen,
  onClose,
  onSubmit,
  initialValue,
}) => {
  const { handleSubmit, control, reset } = useForm<PartialEtudiant>({
    resolver: zodResolver(schema),
    defaultValues: initialValue ?? {
      nom: "",
      prenom: "",
      email: "",
      dateNaissance: "",
    },
  })
  useEffect(() => {
    if (initialValue) {
      reset(initialValue)
    }
  }, [initialValue, reset])

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <ModalTitle>Ajouter un étudiant</ModalTitle>
      <form onSubmit={handleSubmit(onSubmit)}>
        <Input label="Nom" control={control} name="nom" type="text" />
        <Input label="Prénom" control={control} name="prenom" type="text" />
        <Input label="Email" control={control} name="email" type="email" />
        <Input
          label="Date de naissance"
          control={control}
          name="dateNaissance"
          type="date"
        />
        <ModalFooter>
          <Button type="submit">Enregistrer</Button>
        </ModalFooter>
      </form>
    </Modal>
  )
}
