import { useState } from "react";
import { Link } from "react-router-dom";
import { useBlog } from "../../Context/BlogContext";

export default function AdminSettings() {
  const { settings, updateSiteBranding, updateContactInfo, updatePlans, updateCategories } = useBlog();
  const [activeTab, setActiveTab] = useState("branding");
  const [formData, setFormData] = useState(settings);

  const handleBrandingSubmit = (e) => {
    e.preventDefault();
    updateSiteBranding(formData.siteName, formData.siteTagline);
    alert("Site branding updated successfully!");
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    updateContactInfo(formData.contactEmail, formData.contactPhone, formData.contactAddress);
    alert("Contact information updated successfully!");
  };

  const handlePriceChange = (plan, price) => {
    const newPlans = { ...formData.plans };
    newPlans[plan].price = parseInt(price);
    setFormData({ ...formData, plans: newPlans });
  };

  const handlePlansSubmit = (e) => {
    e.preventDefault();
    updatePlans(formData.plans);
    alert("Pricing plans updated successfully!");
  };

  const handleCategoryChange = (index, value) => {
    const newCategories = [...formData.categories];
    newCategories[index] = value;
    setFormData({ ...formData, categories: newCategories });
  };

  const addCategory = () => {
    setFormData({ ...formData, categories: [...formData.categories, "New Category"] });
  };

  const removeCategory = (index) => {
    const newCategories = formData.categories.filter((_, i) => i !== index);
    setFormData({ ...formData, categories: newCategories });
  };

  const handleCategoriesSubmit = (e) => {
    e.preventDefault();
    updateCategories(formData.categories);
    alert("Categories updated successfully!");
  };

  return (
    <div className="min-h-screen bg-gray-900">
      {/* Header */}
      <div className="bg-gradient-to-r from-amber-900 to-amber-800 text-white shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-3xl font-bold">⚙️ Admin Settings</h1>
          <Link to="/Admin/Panel" className="bg-amber-700 hover:bg-amber-600 text-white font-bold py-2 px-6 rounded-lg transition">
            ← Back to Panel
          </Link>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-12">
        {/* Tabs */}
        <div className="flex gap-4 mb-8 overflow-x-auto pb-4">
          {[
            { id: "branding", label: "🎨 Branding", icon: "Site Name & Tagline" },
            { id: "contact", label: "📞 Contact", icon: "Contact Details" },
            { id: "pricing", label: "💰 Pricing", icon: "Plan Prices" },
            { id: "categories", label: "📚 Categories", icon: "Book Categories" }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-6 py-3 rounded-lg font-bold whitespace-nowrap transition ${
                activeTab === tab.id
                  ? "bg-amber-700 text-white"
                  : "bg-gray-800 text-gray-300 hover:bg-gray-700"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="bg-gray-800 rounded-lg shadow-lg p-8">
          {/* Branding Tab */}
          {activeTab === "branding" && (
            <form onSubmit={handleBrandingSubmit} className="space-y-6">
              <h2 className="text-2xl font-bold text-white mb-6">🎨 Site Branding</h2>
              
              <div>
                <label className="block text-gray-300 font-bold mb-2">Site Name</label>
                <input
                  type="text"
                  value={formData.siteName}
                  onChange={(e) => setFormData({...formData, siteName: e.target.value})}
                  className="w-full bg-gray-700 border border-gray-600 text-white rounded-lg p-3 focus:outline-none focus:border-amber-700"
                  placeholder="e.g., BookVerse"
                />
              </div>

              <div>
                <label className="block text-gray-300 font-bold mb-2">Site Tagline</label>
                <input
                  type="text"
                  value={formData.siteTagline}
                  onChange={(e) => setFormData({...formData, siteTagline: e.target.value})}
                  className="w-full bg-gray-700 border border-gray-600 text-white rounded-lg p-3 focus:outline-none focus:border-amber-700"
                  placeholder="e.g., Your Gateway to Unlimited Books"
                />
              </div>

              <button
                type="submit"
                className="bg-amber-700 hover:bg-amber-800 text-white font-bold py-3 px-6 rounded-lg transition"
              >
                💾 Save Branding
              </button>
            </form>
          )}

          {/* Contact Tab */}
          {activeTab === "contact" && (
            <form onSubmit={handleContactSubmit} className="space-y-6">
              <h2 className="text-2xl font-bold text-white mb-6">📞 Contact Information</h2>
              
              <div>
                <label className="block text-gray-300 font-bold mb-2">Contact Email</label>
                <input
                  type="email"
                  value={formData.contactEmail}
                  onChange={(e) => setFormData({...formData, contactEmail: e.target.value})}
                  className="w-full bg-gray-700 border border-gray-600 text-white rounded-lg p-3 focus:outline-none focus:border-amber-700"
                  placeholder="info@library.com"
                />
              </div>

              <div>
                <label className="block text-gray-300 font-bold mb-2">Contact Phone</label>
                <input
                  type="tel"
                  value={formData.contactPhone}
                  onChange={(e) => setFormData({...formData, contactPhone: e.target.value})}
                  className="w-full bg-gray-700 border border-gray-600 text-white rounded-lg p-3 focus:outline-none focus:border-amber-700"
                  placeholder="+1 (555) 123-4567"
                />
              </div>

              <div>
                <label className="block text-gray-300 font-bold mb-2">Contact Address</label>
                <input
                  type="text"
                  value={formData.contactAddress}
                  onChange={(e) => setFormData({...formData, contactAddress: e.target.value})}
                  className="w-full bg-gray-700 border border-gray-600 text-white rounded-lg p-3 focus:outline-none focus:border-amber-700"
                  placeholder="123 Library St, City, Country"
                />
              </div>

              <button
                type="submit"
                className="bg-amber-700 hover:bg-amber-800 text-white font-bold py-3 px-6 rounded-lg transition"
              >
                💾 Save Contact Info
              </button>
            </form>
          )}

          {/* Pricing Tab */}
          {activeTab === "pricing" && (
            <form onSubmit={handlePlansSubmit} className="space-y-6">
              <h2 className="text-2xl font-bold text-white mb-6">💰 Subscription Plans</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {Object.entries(formData.plans).map(([key, plan]) => (
                  <div key={key} className="bg-gray-700 rounded-lg p-6">
                    <h3 className="text-xl font-bold text-white mb-4">{plan.name}</h3>
                    <div className="mb-4">
                      <label className="block text-gray-300 font-bold mb-2">Price ({formData.currency})</label>
                      <input
                        type="number"
                        value={plan.price}
                        onChange={(e) => handlePriceChange(key, e.target.value)}
                        className="w-full bg-gray-600 border border-gray-500 text-white rounded-lg p-2 focus:outline-none focus:border-amber-700"
                      />
                    </div>
                    <div className="text-sm text-gray-400">
                      <p className="font-bold mb-2">Features:</p>
                      <ul className="list-disc list-inside space-y-1">
                        {plan.features.map((feature, idx) => (
                          <li key={idx}>{feature}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>

              <button
                type="submit"
                className="bg-amber-700 hover:bg-amber-800 text-white font-bold py-3 px-6 rounded-lg transition"
              >
                💾 Save Pricing Plans
              </button>
            </form>
          )}

          {/* Categories Tab */}
          {activeTab === "categories" && (
            <form onSubmit={handleCategoriesSubmit} className="space-y-6">
              <h2 className="text-2xl font-bold text-white mb-6">📚 Book Categories</h2>
              
              <div className="space-y-4">
                {formData.categories.map((category, index) => (
                  <div key={index} className="flex gap-4 items-center">
                    <input
                      type="text"
                      value={category}
                      onChange={(e) => handleCategoryChange(index, e.target.value)}
                      className="flex-1 bg-gray-700 border border-gray-600 text-white rounded-lg p-3 focus:outline-none focus:border-amber-700"
                      placeholder="Category name"
                    />
                    <button
                      type="button"
                      onClick={() => removeCategory(index)}
                      className="bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded-lg transition"
                    >
                      Remove
                    </button>
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={addCategory}
                className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-6 rounded-lg transition mb-6"
              >
                + Add Category
              </button>

              <button
                type="submit"
                className="w-full bg-amber-700 hover:bg-amber-800 text-white font-bold py-3 px-6 rounded-lg transition"
              >
                💾 Save Categories
              </button>
            </form>
          )}
        </div>

        {/* Info Box */}
        <div className="mt-8 bg-blue-900 border border-blue-600 rounded-lg p-6">
          <h3 className="text-white font-bold mb-2">💡 Important Notes:</h3>
          <ul className="text-blue-200 text-sm space-y-2">
            <li>✓ All changes are saved instantly and applied across the entire site</li>
            <li>✓ Site branding changes appear in the navbar and homepage</li>
            <li>✓ Pricing changes affect new purchases immediately</li>
            <li>✓ Categories are used for book organization and filtering</li>
            <li>✓ Contact information appears on the Contact page and footer</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
