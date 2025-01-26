import { Edit,Trash2 } from "lucide-react"
import { useState } from "react"
import { Table } from "../../../components/Table"
import {
  type Parcours,
  useCreateParcours,
  useListParcours,
  useUpdateParcours,
  useDeleteParcours
} from "../hooks/useParcoursProvider"
import {
  ParcoursModalForm,
  PartialParcours,
} from "../components/ParcoursModalForm"

export const ParcoursPage: React.FC = () => {
  // État pour gérer l'ouverture et le mode de la modale (création ou édition)
  const [modalOpen, setModalOpen] = useState<{
    create?: boolean // Modale de création ouverte ?
    edit?: boolean  // Modale d'édition ouverte ?
    parcours?: Parcours // Parcours en cours d'édition
  }>({
    create: false, // Initialement, aucune modale ouverte
    edit: false,  // Initialement, aucune modale ouverte
  })

  const { mutate: createParcours } = useCreateParcours() // Mutation pour créer un parcours
  const { mutate: updateParcours } = useUpdateParcours() // Mutation pour mettre à jour un parcours
  const { mutate: deleteParcours } = useDeleteParcours(); // Récupérer la fonction mutate pour la suppression
  const { data } = useListParcours() // Récupère la liste des parcours

  // Fonction pour gérer la création d'un parcours
  const handleCreate = (parcours: PartialParcours) => {
    createParcours(
      {
        nomParcours: parcours.nomParcours,
        anneeFormation: parcours.anneeFormation,
      },
      {
        onSuccess: () => {
          setModalOpen({}) // Ferme la modale après la création
        },
      }
    )
  }

  // Fonction pour gérer la mise à jour d'un parcours
  const handleUpdate = (id: string, parcours: PartialParcours) => {
    updateParcours(
      {
        id,
        nomParcours: parcours.nomParcours,
        anneeFormation: parcours.anneeFormation,
      },
      {
        onSuccess: () => {
          setModalOpen({}) // Ferme la modale après la mise à jour
        },
      }
    )
  }

  const  handleDelete = (id: string) => {
        deleteParcours({ id })
  };


  // Fonction pour gérer la soumission du formulaire (création ou mise à jour)
  const handleSubmit = (parcours: PartialParcours) => {
    if (modalOpen.create) {
      handleCreate(parcours) // Si modale de création, crée le parcours
    } else if (modalOpen.edit) {
      handleUpdate(modalOpen.parcours?.id!, parcours) // Si modale d'édition, met à jour le parcours
    }
  }

  return (
    <>
      <div className="space-y-4">
        <div className="flex justify-end">
          <button
            onClick={() => setModalOpen({ create: true })} // Ouvre la modale de création
            className="bg-gray-800 p-2 rounded-lg text-white"
          >
            Ajouter un parcours
          </button>
        </div>
        <Table
          data={data}
          columns={[
            { key: "nomParcours", label: "Nom" },
            { key: "anneeFormation", label: "Année" },
            {
              key: "actions",
              label: "Actions",
              render: (parcours) => (
                <>
                <button onClick={() => setModalOpen({ edit: true, parcours })}> {/* Ouvre la modale d'édition */}
                  <Edit />
                </button>
                <button onClick={() => handleDelete(parcours.id)}> {/* Ajout du bouton de suppression */}
                  <Trash2/>
                </button>
                </>
              ),
            },
          ]}
        />
      </div>
      {/* Composant modal pour le formulaire de création et de mise à jour */}
      <ParcoursModalForm
        id={modalOpen.parcours?.id} // ID du parcours en cours d'édition
        isOpen={modalOpen.edit ?? modalOpen.create ?? false} // Détermine si la modale est ouverte
        onClose={() => setModalOpen({})} // Fonction pour fermer la modale
        onSubmit={handleSubmit} // Fonction pour gérer la soumission du formulaire
        initialValue={modalOpen.parcours} // Valeur initiale du formulaire (pour la modale d'édition)
      />
    </>
  )
}