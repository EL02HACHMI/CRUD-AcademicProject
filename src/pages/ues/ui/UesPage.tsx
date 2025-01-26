import { Edit, Trash2 } from "lucide-react";
import { useState } from "react";
import { Table } from "../../../components/Table";
import {
  type Ues,
  useCreateUes,
  useListUes,
  useUpdateUes,
  useDeleteUes,
} from "../hooks";
import { UesModalForm, PartialUes } from "./components/UesModalForm";

export const UesPage: React.FC = () => {
  // État pour gérer l'ouverture et le mode de la modale (création ou édition)
  const [modalOpen, setModalOpen] = useState<{
    create?: boolean; // Modale de création ouverte ?
    edit?: boolean; // Modale d'édition ouverte ?
    ues?: Ues; // Ues en cours d'édition
  }>({
    create: false, // Initialement, aucune modale ouverte
    edit: false, // Initialement, aucune modale ouverte
  });

  const { mutate: createUes } = useCreateUes(); // Mutation pour créer un ues
  const { mutate: updateUes } = useUpdateUes(); // Mutation pour mettre à jour un ues
  const { mutate: deleteUes } = useDeleteUes(); // Mutation pour supprimer un ues

  const { data } = useListUes(); // Récupère la liste des ues

  // Fonction pour gérer la création d'un ues
  const handleCreate = (ues: PartialUes) => {
    createUes(
      {
        nomUes: ues.nomUes,
      },
      {
        onSuccess: () => {
          setModalOpen({}); // Ferme la modale après la création
        },
      }
    );
  };

  // Fonction pour gérer la mise à jour d'un ues
  const handleUpdate = (id: string, ues: PartialUes) => {
    updateUes(
      {
        id: id,
        nomUes: ues.nomUes,
      },
      {
        onSuccess: () => {
          setModalOpen({}); // Ferme la modale après la mise à jour
        },
      }
    );
  };

  // Fonction pour gérer la soumission du formulaire (création ou mise à jour)
  const handleSubmit = (ues: PartialUes) => {
    if (modalOpen.create) {
      handleCreate(ues); // Si modale de création, crée le ues
    } else if (modalOpen.edit) {
      handleUpdate(modalOpen.ues?.id!, ues); // Si modale d'édition, met à jour le ues
    }
  };

  const handleDelete = (id: string) => {
      deleteUes({id})
  };

  return (
    <>
      <div className="space-y-4">
        <div className="flex justify-end">
          <button
            onClick={() => setModalOpen({ create: true })} // Ouvre la modale de création
            className="bg-gray-800 p-2 rounded-lg text-white"
          >
            Ajouter un ues
          </button>
        </div>
        <Table
          data={data}
          columns={[
            { key: "nomUes", label: "Nom" },
            {
              key: "actions",
              label: "Actions",
              render: (ues) => (
                <>
                  <button onClick={() => setModalOpen({ edit: true, ues })}>
                    <Edit />
                  </button>
                  <button onClick={() => handleDelete(ues.id)}>
                    <Trash2 />
                  </button>
                </>
              ),
            },
          ]}
        />
      </div>
      {/* Composant modal pour le formulaire de création et de mise à jour */}
      <UesModalForm
        id={modalOpen.ues?.id} // ID du ues en cours d'édition
        isOpen={modalOpen.edit ?? modalOpen.create ?? false} // Détermine si la modale est ouverte
        onClose={() => setModalOpen({})} // Fonction pour fermer la modale
        onSubmit={handleSubmit} // Fonction pour gérer la soumission du formulaire
        initialValue={modalOpen.ues} // Valeur initiale du formulaire (pour la modale d'édition)
      />
    </>
  );
};

export default UesPage;