import { useEffect, useState } from "react";
import { Modal, Input } from "../../../../components";
import { Ues } from "../../hooks";

export type PartialUes = Omit<Ues, "id"> | Ues;

type Props = {
  isOpen: boolean;
  onSubmit: (ues: PartialUes) => void;
  onClose: () => void;
  id?: string;
  initialValue?: PartialUes;
};

export const UesModalForm: React.FC<Props> = ({
  isOpen,
  onClose,
  onSubmit,
  id,
  initialValue,
}) => {
  const [form, setForm] = useState<PartialUes>(
    initialValue ?? { nomUes: "" }
  );

  useEffect(() => {
    if (initialValue) {
      setForm(initialValue);
    }
  }, [initialValue]);

  return (
    <Modal
      isOpen={isOpen}
      onClose={() => {
        setForm({ nomUes: "" });
        onClose();
      }}
    >
      <h2 className="text-xl font-bold mb-4">Ajouter un ues</h2>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          onSubmit({
            id,
            nomUes: form.nomUes,
          });
          onClose();
        }}
      >
        <Input
          id="name"
          label="Nom du ues"
          value={form.nomUes}
          onChange={(e) => {
            setForm((prevForm) => ({
              ...prevForm,
              nomUes: e.target.value,
            }));
          }}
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
  );
};