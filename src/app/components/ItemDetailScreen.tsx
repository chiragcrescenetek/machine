import { useState } from 'react';
import { Edit, Save, Database, ArrowLeft, AlertCircle, Calendar } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card } from './ui/card';
import { toast } from 'sonner';

interface PriceHistory {
  id: string;
  oldPrice: number;
  newPrice: number;
  date: string;
}

interface Item {
  id: string;
  type: string;
  companyName: string;
  price?: string;
  gauge?: string;
  address?: string;
  turns?: string;
  length?: string;
  pcsQty?: string;
  notes?: string;
  priceHistory?: PriceHistory[];
}

interface ItemDetailScreenProps {
  item: Item;
  onUpdatePrice: (itemId: string, newPrice: number, priceHistory: PriceHistory[]) => void;
  onBack: () => void;
}

export function ItemDetailScreen({ item, onUpdatePrice, onBack }: ItemDetailScreenProps) {
  const [isEditingPrice, setIsEditingPrice] = useState(false);
  const [newPrice, setNewPrice] = useState('');
  const [showError, setShowError] = useState(false);
  const [priceHistory, setPriceHistory] = useState<PriceHistory[]>(item.priceHistory || []);

  const handleEditPrice = () => {
    setIsEditingPrice(true);
    setNewPrice(item.price || '');
  };

  const validatePrice = (): boolean => {
    const price = parseFloat(newPrice);
    if (isNaN(price) || price < 0) {
      setShowError(true);
      toast.error('Please enter a valid price');
      return false;
    }
    setShowError(false);
    return true;
  };

  const handleSavePrice = () => {
    if (!validatePrice()) {
      return;
    }

    const currentDate = new Date().toISOString();
    const oldPrice = parseFloat(item.price || '0');
    const price = parseFloat(newPrice);

    // Store old price in history
    const newHistoryEntry: PriceHistory = {
      id: Date.now().toString(),
      oldPrice: oldPrice,
      newPrice: price,
      date: currentDate
    };

    const updatedHistory = [...priceHistory, newHistoryEntry];
    setPriceHistory(updatedHistory);

    // Save to database (simulated)
    onUpdatePrice(item.id, price, updatedHistory);
    
    setIsEditingPrice(false);
    toast.success('Price updated successfully');
  };

  const handleCancelEdit = () => {
    setIsEditingPrice(false);
    setNewPrice('');
    setShowError(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 pb-20">
      <div className="max-w-md mx-auto space-y-4">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900">Item Details</h1>
            <p className="text-sm text-gray-600">{item.companyName}</p>
          </div>
          <Button onClick={onBack} variant="outline" size="sm">
            <ArrowLeft className="w-4 h-4 mr-1" />
            Back
          </Button>
        </div>

        <Card className="p-6 space-y-4">
          <div className="flex items-center justify-between pb-4 border-b">
            <h2 className="font-medium text-gray-900">Price Information</h2>
            {!isEditingPrice && (
              <Button
                onClick={handleEditPrice}
                size="sm"
                className="bg-amber-100 hover:bg-amber-200 text-amber-900"
              >
                <Edit className="w-4 h-4 mr-1" />
                Edit Price
              </Button>
            )}
          </div>

          {isEditingPrice ? (
            <div className="space-y-4">
              <div className="bg-pink-50 p-4 rounded-lg border border-pink-200">
                <Label htmlFor="newPrice" className="text-sm font-medium">Enter New Price</Label>
                <Input
                  id="newPrice"
                  type="number"
                  step="0.01"
                  value={newPrice}
                  onChange={(e) => setNewPrice(e.target.value)}
                  placeholder="Enter new price"
                  className="mt-2"
                />
              </div>

              {showError && (
                <div className="bg-pink-100 border border-pink-300 rounded-lg p-3 flex items-center gap-2">
                  <AlertCircle className="w-5 h-5 text-pink-600" />
                  <span className="text-sm text-pink-900">Invalid price! Please enter a valid number.</span>
                </div>
              )}

              <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-blue-900">Save Item</span>
                  <Database className="w-5 h-5 text-blue-600" />
                </div>
                <p className="text-xs text-blue-700 mb-3">Store Old Price in History</p>
                <p className="text-xs text-blue-700 mb-3">Capture Current Date</p>
                <p className="text-xs text-blue-700">Save New Price</p>
              </div>

              <div className="flex gap-2">
                <Button
                  onClick={handleSavePrice}
                  className="flex-1 bg-green-500 hover:bg-green-600 text-white"
                >
                  <Save className="w-4 h-4 mr-2" />
                  Save
                </Button>
                <Button
                  onClick={handleCancelEdit}
                  variant="outline"
                  className="flex-1"
                >
                  Cancel
                </Button>
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <span className="text-sm text-gray-600">Current Price</span>
                  <p className="text-xl font-semibold text-gray-900">
                    ${parseFloat(item.price || '0').toFixed(2)}
                  </p>
                </div>
                {item.gauge && (
                  <div>
                    <span className="text-sm text-gray-600">Gauge</span>
                    <p className="font-medium text-gray-900">{item.gauge}</p>
                  </div>
                )}
              </div>

              {item.address && (
                <div>
                  <span className="text-sm text-gray-600">Address</span>
                  <p className="font-medium text-gray-900">{item.address}</p>
                </div>
              )}

              {item.turns && (
                <div>
                  <span className="text-sm text-gray-600">Turns</span>
                  <p className="font-medium text-gray-900">{item.turns}</p>
                </div>
              )}

              {item.notes && (
                <div className="pt-2 border-t">
                  <span className="text-sm text-gray-600">Notes</span>
                  <p className="text-sm text-gray-900">{item.notes}</p>
                </div>
              )}
            </div>
          )}
        </Card>

        {priceHistory.length > 0 && (
          <Card className="p-6">
            <h3 className="font-medium text-gray-900 mb-4 flex items-center gap-2">
              <Calendar className="w-5 h-5 text-blue-600" />
              Price History
            </h3>
            <div className="space-y-3">
              {priceHistory.map((history) => (
                <div
                  key={history.id}
                  className="bg-blue-50 p-3 rounded-lg border border-blue-200"
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-medium text-blue-900">
                      ${history.oldPrice.toFixed(2)} → ${history.newPrice.toFixed(2)}
                    </span>
                    <span className="text-xs text-blue-700">
                      {new Date(history.date).toLocaleDateString()}
                    </span>
                  </div>
                  <p className="text-xs text-blue-600">
                    {new Date(history.date).toLocaleTimeString()}
                  </p>
                </div>
              ))}
            </div>
          </Card>
        )}
      </div>
    </div>
  );
}
