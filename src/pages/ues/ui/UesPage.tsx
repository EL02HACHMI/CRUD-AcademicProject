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
import { Button } from "../../../components/Button";


export const UesPage: React.FC = () => {
  const [modalOpen, setModalOpen] = useState<{
    create?: boolean;
    edit?: boolean;
    ues?: Ues;
  }>({
    create: false,
    edit: false,
  });

  const { mutate: createUes } = useCreateUes();
  const { mutate: updateUes } = useUpdateUes();
  const { mutate: deleteUes } = useDeleteUes();

  const { data } = useListUes();

  const handleCreate = (ues: PartialUes) => {
    createUes(
      {
        nomUes: ues.nomUes,
      },
      {
        onSuccess: () => {
          setModalOpen({});
        },
      }
    );
  };

  const handleUpdate = (id: string, ues: PartialUes) => {
    updateUes(
      {
        id: id,
        nomUes: ues.nomUes,
      },
      {
        onSuccess: () => {
          setModalOpen({});
        },
      }
    );
  };

  const handleSubmit = (ues: PartialUes) => {
    if (modalOpen.create) {
      handleCreate(ues);
    } else if (modalOpen.edit) {
      handleUpdate(modalOpen.ues?.id!, ues);
    }
  };

    const handleDelete = (id: string) => {
       deleteUes({id})
  };

  return (
    <>
      <div className="space-y-4">
        <div className="flex justify-end">
          <Button onClick={() => setModalOpen({ create: true })}>
            Ajouter un ues
          </Button>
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
                  <Button variant="ghost" size="icon" onClick={() => setModalOpen({ edit: true, ues })}>
                    <Edit />
                  </Button>
                    <Button variant="ghost" size="icon" onClick={() => handleDelete(ues.id)}>
                    <Trash2 />
                  </Button>
                </>
              ),
            },
          ]}
        />
      </div>
      <UesModalForm
        id={modalOpen.ues?.id}
        isOpen={modalOpen.edit ?? modalOpen.create ?? false}
        onClose={() => setModalOpen({})}
        onSubmit={handleSubmit}
        initialValue={modalOpen.ues}
      />
    </>
  );
};
export default UesPage;