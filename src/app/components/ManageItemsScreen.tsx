import { useState } from 'react';
import { Plus, ArrowLeft, Package, DollarSign } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';

export interface Item {
  id: string;
  type: string;
  companyName: string;
  price?: string;
  gauge?: string;
  address?: string;
  notes?: string;
}

interface ManageItemsScreenProps {
  companyName: string;
  items: Item[];
  onAddItem: () => void;
  onItemClick: (item: Item) => void;
  onBack: () => void;
}

export function ManageItemsScreen({ 
  companyName, 
  items, 
  onAddItem, 
  onItemClick,
  onBack 
}: ManageItemsScreenProps) {
  return (
    <div className="min-h-screen bg-gray-50 p-4 pb-20">
      <div className="max-w-md mx-auto space-y-4">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900">Manage Items</h1>
            <p className="text-sm text-gray-600">{companyName}</p>
          </div>
          <Button onClick={onBack} variant="outline" size="sm">
            <ArrowLeft className="w-4 h-4 mr-1" />
            Back
          </Button>
        </div>

        <Button
          onClick={onAddItem}
          className="w-full bg-teal-500 hover:bg-teal-600 text-white"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add New Item / Machine
        </Button>

        <div className="space-y-3">
          <h2 className="font-medium text-gray-700">Items & Machines</h2>
          
          {items.length > 0 ? (
            <div className="space-y-2">
              {items.map((item) => (
                <Card
                  key={item.id}
                  className="p-4 hover:bg-blue-50 cursor-pointer transition-colors"
                  onClick={() => onItemClick(item)}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <Package className="w-4 h-4 text-blue-600" />
                        <span className="text-xs font-medium text-blue-600 uppercase">
                          {item.type}
                        </span>
                      </div>
                      
                      {item.gauge && (
                        <p className="text-sm text-gray-700 mb-1">
                          <span className="font-medium">Gauge:</span> {item.gauge}
                        </p>
                      )}
                      
                      {item.address && (
                        <p className="text-sm text-gray-600 mb-1">
                          <span className="font-medium">Address:</span> {item.address}
                        </p>
                      )}

                      {item.price && (
                        <div className="flex items-center gap-1 mt-2">
                          <DollarSign className="w-4 h-4 text-green-600" />
                          <span className="font-semibold text-green-700">
                            ${parseFloat(item.price).toFixed(2)}
                          </span>
                        </div>
                      )}

                      {item.notes && (
                        <p className="text-xs text-gray-500 mt-2 line-clamp-2">
                          {item.notes}
                        </p>
                      )}
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          ) : (
            <Card className="p-8 text-center">
              <Package className="w-12 h-12 text-gray-300 mx-auto mb-3" />
              <p className="text-gray-500">No items added yet</p>
              <p className="text-sm text-gray-400 mt-1">
                Click the button above to add your first item
              </p>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
