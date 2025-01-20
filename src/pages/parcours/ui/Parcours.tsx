import { useState } from "react"
import { Input, InputSelect, Modal } from "../../../components"
import { useCreateParcours, useListParcours } from "../hooks/useParcoursProvider"
import { Table } from "../../../components/Table"

export const Parcours: React.FC = () => {
  const [createModalOpen, setCreateModalOpen] = useState(false)
  const [form, setForm] = useState({ name: "", year: 1 })
  const { mutate: createParcours } = useCreateParcours()
  const { data: parcours } = useListParcours()

  const handleSubmit = () => {
    createParcours(
      { nomParcours: form.name, anneeFormation: form.year },
      {
        onSuccess: () => {
          setCreateModalOpen(false)
        },
      }
    )
  }

  return (
    <>
      <div className="space-y-4">
        <div className="flex justify-end">
          <button
            onClick={() => setCreateModalOpen(true)}
            className="bg-gray-800 p-2 rounded-lg text-white"
          >
            Ajouter un parcours
          </button>
        </div>
        <Table
        data={parcours}
        columns={[
          { key: "nomParcours", label: "Nom" },
          { key: "anneeFormation", label: "Année" },
        ]}
      />
  </div>

      <Modal isOpen={createModalOpen} onClose={() => setCreateModalOpen(false)}>
        <h2 className="text-xl font-bold mb-4">Ajouter un parcours</h2>
        <form
          onSubmit={(e) => {
            e.preventDefault()
            handleSubmit()
          }}
        >
          <Input
            id="name"
            label="Nom du parcours"
            value={form.name}
            onChange={(e) => {
              setForm((prevForm) => ({ ...prevForm, name: e.target.value }))
            }}
          />
          <InputSelect
            id="year"
            label="Année"
            options={[
              { value: "1", label: "1ère année" },
              { value: "2", label: "2ème année" },
            ]}
            value={form.year}
            onChange={(value) =>
              setForm((prevForm) => ({ ...prevForm, year: parseInt(value) }))
            }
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
    </>
  )
}
