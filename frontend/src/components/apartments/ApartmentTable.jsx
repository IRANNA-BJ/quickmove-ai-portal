import { useEffect, useState } from "react";
import apartmentAPI from "../../api/apartmentApi";

import AddApartmentModal from "./AddApartmentModal";
import EditApartmentModal from "./EditApartmentModal";

function ApartmentTable() {
  const [apartments, setApartments] = useState([]);

  const [search, setSearch] = useState("");

  const [showAdd, setShowAdd] = useState(false);

  const [editingApartment, setEditingApartment] =
    useState(null);

  useEffect(() => {
    fetchApartments();
  }, []);

  const fetchApartments = async () => {
    try {
      const res = await apartmentAPI.get("/");

      setApartments(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const handleDelete = async (id) => {
    if (
      !window.confirm(
        "Delete this apartment?"
      )
    )
      return;

    try {
      await apartmentAPI.delete("/" + id);

      fetchApartments();
    } catch (error) {
      console.log(error);
    }
  };

  const filteredApartments =
    apartments.filter((apartment) =>
      apartment.apartmentName
        .toLowerCase()
        .includes(search.toLowerCase())
    );

  return (
    <div className="bg-white rounded-xl shadow p-6">

      <div className="flex justify-between mb-6">

        <h2 className="text-2xl font-bold">
          Apartments
        </h2>

        <button
          onClick={() => setShowAdd(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg"
        >
          + Add Apartment
        </button>

      </div>

      <input
        placeholder="Search Apartment..."
        className="border p-3 rounded-lg w-full mb-6"
        value={search}
        onChange={(e) =>
          setSearch(e.target.value)
        }
      />

      <table className="w-full">

        <thead>

          <tr className="border-b">

            <th className="text-left py-3">
              Apartment
            </th>

            <th>Building</th>

            <th>City</th>

            <th>Manager</th>

            <th>Phone</th>

            <th>Actions</th>

          </tr>

        </thead>

        <tbody>

          {filteredApartments.map(
            (apartment) => (

              <tr
                key={apartment._id}
                className="border-b"
              >
                <td className="py-4">
                  {
                    apartment.apartmentName
                  }
                </td>

                <td>
                  {apartment.building}
                </td>

                <td>
                  {apartment.city}
                </td>

                <td>
                  {apartment.manager}
                </td>

                <td>
                  {apartment.phone}
                </td>

                <td className="flex gap-2 py-3">

                  <button
                    onClick={() =>
                      setEditingApartment(
                        apartment
                      )
                    }
                    className="bg-green-600 text-white px-3 py-1 rounded"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() =>
                      handleDelete(
                        apartment._id
                      )
                    }
                    className="bg-red-600 text-white px-3 py-1 rounded"
                  >
                    Delete
                  </button>

                </td>

              </tr>

            )
          )}

        </tbody>

      </table>

      {showAdd && (
        <AddApartmentModal
          onClose={() => {
            setShowAdd(false);
            fetchApartments();
          }}
        />
      )}

      {editingApartment && (
        <EditApartmentModal
          apartment={
            editingApartment
          }
          onClose={() => {
            setEditingApartment(
              null
            );

            fetchApartments();
          }}
        />
      )}

    </div>
  );
}

export default ApartmentTable;