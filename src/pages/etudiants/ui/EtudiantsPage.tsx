import { Edit, Trash2 } from "lucide-react"
import { useState, useEffect } from "react"
import { Table } from "../../../components/Table"
import {
  type Etudiant,
  useCreateEtudiant,
  useListEtudiants,
  useUpdateEtudiant,
  useDeleteEtudiant,
} from "../hooks/useEtudiantsProvider"
import {
  EtudiantModalForm,
  PartialEtudiant,
} from "../components/EtudiantModalForm"
import { Button } from "../../../components/Button"

export const EtudiantsPage: React.FC = () => {
  const [modalOpen, setModalOpen] = useState<{
    create?: boolean
    edit?: boolean
    etudiant?: Etudiant
  }>({
    create: false,
    edit: false,
  })

  useEffect(() => {
    setModalOpen({ create: true })
  }, [])

  const { mutate: createEtudiant } = useCreateEtudiant()
  const { mutate: updateEtudiant } = useUpdateEtudiant()
  const { mutate: deleteEtudiant } = useDeleteEtudiant()
  const { data } = useListEtudiants()

  const handleCreate = (etudiant: PartialEtudiant) => {
    createEtudiant(etudiant as Omit<Etudiant, "id">, {
      onSuccess: () => {
        setModalOpen({})
      },
    })
  }
  const handleUpdate = (id: string, etudiant: PartialEtudiant) => {
    updateEtudiant(
      {
        id,
        ...(etudiant as Omit<Etudiant, "id">),
      } as Etudiant,
      {
        onSuccess: () => {
          setModalOpen({})
        },
      }
    )
  }

  const handleDelete = (id: string) => {
    deleteEtudiant({ id })
  }

  const handleSubmit = (etudiant: PartialEtudiant) => {
    if (modalOpen.create) {
      handleCreate(etudiant)
    } else if (modalOpen.edit) {
      handleUpdate(modalOpen.etudiant?.id!, etudiant)
    }
  }

  return (
    <>
      <div className="space-y-4">
        <div className="flex justify-end">
          <Button onClick={() => setModalOpen({ create: true })}>
            Ajouter un etudiant
          </Button>
        </div>
        <Table
          data={data}
          columns={[
            { key: "nom", label: "Nom" },
            { key: "prenom", label: "Prenom" },
            { key: "email", label: "Email" },
            { key: "dateNaissance", label: "Date de naissance" },
            {
              key: "actions",
              label: "Actions",
              render: (etudiant) => (
                <>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setModalOpen({ edit: true, etudiant })}
                  >
                    <Edit />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handleDelete(etudiant.id)}
                  >
                    <Trash2 />
                  </Button>
                </>
              ),
            },
          ]}
        />
      </div>
      <EtudiantModalForm
        isOpen={modalOpen.edit ?? modalOpen.create ?? false}
        onClose={() => setModalOpen({})}
        onSubmit={handleSubmit}
        initialValue={modalOpen.etudiant}
      />
    </>
  )
}
export default EtudiantsPage
