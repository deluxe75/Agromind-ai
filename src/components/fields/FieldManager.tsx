import React, { useState, useRef, useEffect } from 'react';
import {
  MapPin,
  Plus,
  Layers,
  Sprout,
  ShieldCheck,
  Calendar,
  Trash2,
  Edit3,
  X,
  Compass,
} from 'lucide-react';
import { useFarm } from '../../context/FarmContext';
import { Field } from '../../types';

export const FieldManager: React.FC = () => {
  const { fields, addField, activeFarm } = useFarm();
  const [selectedField, setSelectedField] = useState<Field | null>(fields[0] || null);
  const [showAddModal, setShowAddModal] = useState(false);

  // New field form state
  const [newFieldName, setNewFieldName] = useState('');
  const [newCrop, setNewCrop] = useState('Maize');
  const [newVariety, setNewVariety] = useState('');
  const [newSize, setNewSize] = useState('1.5');
  const [newSoil, setNewSoil] = useState('Loamy');
  const [newIrrigation, setNewIrrigation] = useState('Rain-fed');

  // Canvas map reference
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw background farm topology grid
    ctx.fillStyle = '#062016';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Grid lines
    ctx.strokeStyle = '#0d3827';
    ctx.lineWidth = 1;
    for (let x = 0; x < canvas.width; x += 30) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, canvas.height);
      ctx.stroke();
    }
    for (let y = 0; y < canvas.height; y += 30) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(canvas.width, y);
      ctx.stroke();
    }

    // Render Field Boundaries as colored polygons
    const colors = ['#10b981', '#f59e0b', '#3b82f6', '#ec4899'];

    fields.forEach((field, idx) => {
      const color = colors[idx % colors.length];
      const isSelected = selectedField?.id === field.id;

      ctx.beginPath();
      const coords = field.gpsBoundary;
      if (coords && coords.length > 0) {
        // Map GPS to canvas space
        coords.forEach((pt, i) => {
          const cx = (pt.lng - 7.22) * 15000 + 100 + (idx * 60);
          const cy = (pt.lat - 8.87) * 15000 + 100 + (idx * 40);
          if (i === 0) ctx.moveTo(cx, cy);
          else ctx.lineTo(cx, cy);
        });
        ctx.closePath();

        ctx.fillStyle = isSelected ? `${color}66` : `${color}33`;
        ctx.fill();
        ctx.strokeStyle = color;
        ctx.lineWidth = isSelected ? 3 : 1.5;
        ctx.stroke();

        // Label center
        const labelX = (coords[0]?.lng - 7.22) * 15000 + 130 + (idx * 60);
        const labelY = (coords[0]?.lat - 8.87) * 15000 + 120 + (idx * 40);

        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 12px Inter, sans-serif';
        ctx.fillText(`${field.name} (${field.sizeHectares} ha)`, labelX, labelY);
      }
    });
  }, [fields, selectedField]);

  const handleCreateField = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFieldName.trim()) return;

    await addField({
      name: newFieldName,
      crop: newCrop,
      variety: newVariety || 'Hybrid Quality',
      sizeHectares: parseFloat(newSize) || 1.0,
      soilType: newSoil,
      irrigationMethod: newIrrigation,
      plantingDate: new Date().toISOString().split('T')[0],
      expectedHarvestDate: '2026-11-15',
      currentStage: 'Land Prep',
    });

    setNewFieldName('');
    setShowAddModal(false);
  };

  return (
    <div className="space-y-6 pb-12 max-w-5xl mx-auto">
      {/* Header */}
      <div className="bg-gradient-to-r from-emerald-900 via-emerald-850 to-green-950 rounded-3xl p-6 sm:p-8 border border-emerald-700/60 shadow-xl text-white">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500 flex items-center justify-center text-emerald-950 font-bold shadow-lg">
              <MapPin className="w-7 h-7" />
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-extrabold font-display">
                Field Boundary & Crop Management
              </h1>
              <p className="text-xs sm:text-sm text-emerald-200/90">
                Interactive GPS mapping, crop stages, soil boundaries & health scores.
              </p>
            </div>
          </div>

          <button
            onClick={() => setShowAddModal(true)}
            className="bg-amber-500 hover:bg-amber-400 text-emerald-950 font-bold px-4 py-2.5 rounded-2xl shadow-lg transition-transform active:scale-95 flex items-center space-x-2 text-xs sm:text-sm"
          >
            <Plus className="w-4 h-4 text-emerald-950" />
            <span>Add New Field Block</span>
          </button>
        </div>
      </div>

      {/* Main Grid: Interactive Canvas Map & Field List */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Canvas Map */}
        <div className="lg:col-span-2 bg-emerald-950/80 border border-emerald-800 rounded-3xl p-5 shadow-xl space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2 text-white font-bold text-sm font-display">
              <Compass className="w-4 h-4 text-amber-400" />
              <span>Interactive Farm GIS Map (Abuja GPS Coordinates)</span>
            </div>
            <span className="text-xs text-emerald-300 font-medium bg-emerald-900/60 px-3 py-1 rounded-full border border-emerald-700">
              Total Area: {fields.reduce((sum, f) => sum + f.sizeHectares, 0).toFixed(1)} Hectares
            </span>
          </div>

          {/* Canvas Element */}
          <div className="relative rounded-2xl overflow-hidden border border-emerald-700/80 shadow-inner">
            <canvas
              ref={canvasRef}
              width={600}
              height={360}
              className="w-full h-80 object-cover bg-emerald-950"
            />
            <div className="absolute bottom-3 left-3 bg-emerald-950/90 border border-emerald-700 p-2 rounded-xl text-[10px] text-emerald-300 space-y-1">
              <div className="font-bold text-white">Map Legend:</div>
              <div className="flex items-center space-x-2">
                <span className="w-2.5 h-2.5 rounded bg-emerald-500"></span>
                <span>Maize</span>
                <span className="w-2.5 h-2.5 rounded bg-amber-500"></span>
                <span>Cassava</span>
                <span className="w-2.5 h-2.5 rounded bg-blue-500"></span>
                <span>Tomato</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Col: Fields Selector List */}
        <div className="space-y-4">
          <div className="bg-emerald-950/80 border border-emerald-800 rounded-3xl p-5 shadow-xl space-y-3">
            <h3 className="font-bold text-white text-sm flex items-center space-x-2 font-display">
              <Layers className="w-4 h-4 text-amber-400" />
              <span>Field Blocks ({fields.length})</span>
            </h3>

            <div className="space-y-3 max-h-[360px] overflow-y-auto pr-1">
              {fields.map((field) => {
                const isSelected = selectedField?.id === field.id;
                return (
                  <div
                    key={field.id}
                    onClick={() => setSelectedField(field)}
                    className={`p-3.5 rounded-2xl border cursor-pointer transition-all ${
                      isSelected
                        ? 'bg-emerald-900/90 border-amber-500 shadow-lg'
                        : 'bg-emerald-900/30 border-emerald-800 hover:bg-emerald-900/60'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-bold text-xs text-white">{field.name}</span>
                      <span
                        className={`text-[9px] font-bold px-2 py-0.5 rounded-full ${
                          field.healthScore >= 80
                            ? 'bg-emerald-900 text-emerald-300 border border-emerald-600'
                            : 'bg-amber-950 text-amber-300 border border-amber-700'
                        }`}
                      >
                        {field.healthScore}/100
                      </span>
                    </div>

                    <div className="text-[11px] text-emerald-300 space-y-0.5">
                      <div>
                        {field.crop} • {field.sizeHectares} ha
                      </div>
                      <div className="text-emerald-400 text-[10px]">
                        Stage: {field.currentStage}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Selected Field Details Sheet */}
      {selectedField && (
        <div className="bg-emerald-950/90 border border-emerald-800 rounded-3xl p-6 shadow-xl space-y-4">
          <div className="flex items-center justify-between border-b border-emerald-800 pb-3">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-800 flex items-center justify-center text-emerald-300 font-bold">
                <Sprout className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-extrabold text-white text-lg font-display">
                  {selectedField.name}
                </h3>
                <p className="text-xs text-emerald-300">
                  {selectedField.crop} ({selectedField.variety}) • {selectedField.sizeHectares} Hectares
                </p>
              </div>
            </div>

            <span className="bg-emerald-900 text-emerald-200 border border-emerald-600 text-xs font-bold px-3 py-1 rounded-full">
              Health Score: {selectedField.healthScore}/100
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 text-xs">
            <div className="bg-emerald-900/40 p-3 rounded-xl border border-emerald-800">
              <span className="text-emerald-400 block font-semibold">Planting Date</span>
              <span className="font-bold text-white text-sm">{selectedField.plantingDate}</span>
            </div>

            <div className="bg-emerald-900/40 p-3 rounded-xl border border-emerald-800">
              <span className="text-emerald-400 block font-semibold">Expected Harvest</span>
              <span className="font-bold text-amber-300 text-sm">{selectedField.expectedHarvestDate}</span>
            </div>

            <div className="bg-emerald-900/40 p-3 rounded-xl border border-emerald-800">
              <span className="text-emerald-400 block font-semibold">Soil Type</span>
              <span className="font-bold text-white text-sm">{selectedField.soilType}</span>
            </div>

            <div className="bg-emerald-900/40 p-3 rounded-xl border border-emerald-800">
              <span className="text-emerald-400 block font-semibold">Irrigation</span>
              <span className="font-bold text-white text-sm">{selectedField.irrigationMethod}</span>
            </div>
          </div>

          {selectedField.fertilizerHistory && (
            <div className="bg-emerald-900/20 p-3.5 rounded-xl border border-emerald-850 text-xs">
              <span className="font-bold text-emerald-300 block mb-1">Fertilizer Application History:</span>
              <ul className="list-disc list-inside text-emerald-200 space-y-1">
                {selectedField.fertilizerHistory.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

      {/* Modal: Add New Field Block */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
          <div className="bg-emerald-950 border border-emerald-700 rounded-3xl p-6 max-w-md w-full text-white space-y-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-emerald-800 pb-3">
              <h3 className="font-bold text-base text-white font-display">Create New Field Block</h3>
              <button
                onClick={() => setShowAddModal(false)}
                className="text-emerald-400 hover:text-white p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateField} className="space-y-3 text-xs">
              <div>
                <label className="block font-semibold text-emerald-300 mb-1">Field Name:</label>
                <input
                  type="text"
                  required
                  value={newFieldName}
                  onChange={(e) => setNewFieldName(e.target.value)}
                  placeholder="e.g. East Boundary Rice Paddy"
                  className="w-full bg-emerald-900/50 border border-emerald-700 rounded-xl p-2.5 text-white placeholder-emerald-500 focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-emerald-300 mb-1">Main Crop:</label>
                  <select
                    value={newCrop}
                    onChange={(e) => setNewCrop(e.target.value)}
                    className="w-full bg-emerald-900/50 border border-emerald-700 rounded-xl p-2.5 text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
                  >
                    {['Maize', 'Cassava', 'Tomato', 'Rice', 'Soybeans', 'Cowpea'].map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-emerald-300 mb-1">Variety:</label>
                  <input
                    type="text"
                    value={newVariety}
                    onChange={(e) => setNewVariety(e.target.value)}
                    placeholder="e.g. SAMMAZ 15"
                    className="w-full bg-emerald-900/50 border border-emerald-700 rounded-xl p-2.5 text-white placeholder-emerald-500 focus:outline-none focus:ring-2 focus:ring-amber-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block font-semibold text-emerald-300 mb-1">Size (Ha):</label>
                  <input
                    type="number"
                    step="0.1"
                    value={newSize}
                    onChange={(e) => setNewSize(e.target.value)}
                    className="w-full bg-emerald-900/50 border border-emerald-700 rounded-xl p-2.5 text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-emerald-300 mb-1">Soil Type:</label>
                  <select
                    value={newSoil}
                    onChange={(e) => setNewSoil(e.target.value)}
                    className="w-full bg-emerald-900/50 border border-emerald-700 rounded-xl p-2.5 text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
                  >
                    {['Loamy', 'Clay', 'Sandy', 'Silty'].map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-emerald-300 mb-1">Irrigation:</label>
                  <select
                    value={newIrrigation}
                    onChange={(e) => setNewIrrigation(e.target.value)}
                    className="w-full bg-emerald-900/50 border border-emerald-700 rounded-xl p-2.5 text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
                  >
                    {['Rain-fed', 'Drip', 'Furrow', 'Sprinkler'].map((i) => (
                      <option key={i} value={i}>
                        {i}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="pt-2 flex justify-end space-x-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 rounded-xl bg-emerald-900 text-emerald-300 hover:bg-emerald-800 text-xs font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-emerald-950 text-xs font-bold shadow-md"
                >
                  Save Field Block
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
