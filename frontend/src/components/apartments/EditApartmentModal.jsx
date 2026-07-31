import { useState } from "react";
import apartmentAPI from "../../api/apartmentApi";

function EditApartmentModal({ apartment, onClose }) {
  const [formData, setFormData] = useState({
    apartmentName: apartment.apartmentName,
    building: apartment.building,
    address: apartment.address,
    city: apartment.city,
    state: apartment.state,
    pincode: apartment.pincode,
    manager: apartment.manager,
    phone: apartment.phone,
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      await apartmentAPI.put("/" + apartment._id, formData);
      onClose(); // parent re-fetches
    } catch (error) {
      console.log(error);
      alert("Failed to update apartment. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">

      <div className="bg-white rounded-xl shadow-xl w-[650px] p-8">

        <h2 className="text-3xl font-bold mb-6">
          Edit Apartment
        </h2>

        <form onSubmit={handleSubmit}>

          <div className="grid grid-cols-2 gap-4">

            <input
              type="text"
              name="apartmentName"
              placeholder="Apartment Name"
              value={formData.apartmentName}
              onChange={handleChange}
              className="border rounded-lg p-3"
              required
            />

            <input
              type="text"
              name="building"
              placeholder="Building"
              value={formData.building}
              onChange={handleChange}
              className="border rounded-lg p-3"
              required
            />

            <input
              type="text"
              name="address"
              placeholder="Address"
              value={formData.address}
              onChange={handleChange}
              className="border rounded-lg p-3"
              required
            />

            <input
              type="text"
              name="city"
              placeholder="City"
              value={formData.city}
              onChange={handleChange}
              className="border rounded-lg p-3"
              required
            />

            <input
              type="text"
              name="state"
              placeholder="State"
              value={formData.state}
              onChange={handleChange}
              className="border rounded-lg p-3"
              required
            />

            <input
              type="text"
              name="pincode"
              placeholder="Pincode"
              value={formData.pincode}
              onChange={handleChange}
              className="border rounded-lg p-3"
              required
            />

            <input
              type="text"
              name="manager"
              placeholder="Manager Name"
              value={formData.manager}
              onChange={handleChange}
              className="border rounded-lg p-3"
              required
            />

            <input
              type="text"
              name="phone"
              placeholder="Phone Number"
              value={formData.phone}
              onChange={handleChange}
              className="border rounded-lg p-3"
              required
            />

          </div>

          <div className="flex justify-end gap-4 mt-8">

            <button
              type="button"
              onClick={onClose}
              className="border px-6 py-3 rounded-lg"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={loading}
              className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg"
            >
              {loading ? "Updating..." : "Update Apartment"}
            </button>

          </div>

        </form>

      </div>

    </div>
  );
}

export default EditApartmentModal;