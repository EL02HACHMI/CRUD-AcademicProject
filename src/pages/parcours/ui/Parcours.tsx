import { Edit, Trash2 } from "lucide-react";
import { useState } from "react";
import { Table } from "../../../components/Table";
import {
  type Parcours,
  useCreateParcours,
  useListParcours,
  useUpdateParcours,
  useDeleteParcours,
} from "../hooks/useParcoursProvider";
import {
  ParcoursModalForm,
  PartialParcours,
} from "../components/ParcoursModalForm";
import { Button } from "../../../components/Button";


export const ParcoursPage: React.FC = () => {
  const [modalOpen, setModalOpen] = useState<{
    create?: boolean;
    edit?: boolean;
    parcours?: Parcours;
  }>({
    create: false,
    edit: false,
  });

  const { mutate: createParcours } = useCreateParcours();
  const { mutate: updateParcours } = useUpdateParcours();
  const { mutate: deleteParcours } = useDeleteParcours();
  const { data } = useListParcours();

  const handleCreate = (parcours: PartialParcours) => {
    createParcours(
      {
        nomParcours: parcours.nomParcours,
        anneeFormation: parcours.anneeFormation,
      },
      {
        onSuccess: () => {
          setModalOpen({});
        },
      }
    );
  };

  const handleUpdate = (id: string, parcours: PartialParcours) => {
    updateParcours(
      {
        id,
        nomParcours: parcours.nomParcours,
        anneeFormation: parcours.anneeFormation,
      },
      {
        onSuccess: () => {
          setModalOpen({});
        },
      }
    );
  };

  const handleDelete = (id: string) => {
     deleteParcours({ id });
  };

  const handleSubmit = (parcours: PartialParcours) => {
    if (modalOpen.create) {
      handleCreate(parcours);
    } else if (modalOpen.edit) {
      handleUpdate(modalOpen.parcours?.id!, parcours);
    }
  };

  return (
    <>
      <div className="space-y-4">
        <div className="flex justify-end">
          <Button onClick={() => setModalOpen({ create: true })} >
            Ajouter un parcours
            </Button>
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
                  <Button variant="ghost" size="icon" onClick={() => setModalOpen({ edit: true, parcours })}>
                    <Edit />
                  </Button>
                   <Button variant="ghost" size="icon" onClick={() => handleDelete(parcours.id)}>
                    <Trash2 />
                  </Button>
                </>
              ),
            },
          ]}
        />
      </div>
      <ParcoursModalForm
        isOpen={modalOpen.edit ?? modalOpen.create ?? false}
        onClose={() => {
          setModalOpen({})
        }}
        onSubmit={handleSubmit}
        initialValue={modalOpen.parcours}
      />
    </>
  );
};