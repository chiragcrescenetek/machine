import { useState } from 'react';
import { Save, ArrowLeft } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Card } from './ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { toast } from 'sonner';

interface ItemEntryScreenProps {
  companyName: string;
  onSave: (item: any) => void;
  onBack: () => void;
}

export function ItemEntryScreen({ companyName, onSave, onBack }: ItemEntryScreenProps) {
  const [machineData, setMachineData] = useState({
    gauge: '',
    address: '',
    turns: '',
    length: '',
    price: '',
    pcsQty: '',
    itemLength: ''
  });

  const [itemData, setItemData] = useState({
    gauge: '',
    gear: '',
    bGear: '',
    od: '',
    turn: '',
    length: ''
  });

  const [notes, setNotes] = useState('');

  const handleMachineSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const item = {
      id: Date.now().toString(),
      type: 'machine',
      companyName,
      ...machineData,
      notes,
      createdAt: new Date().toISOString()
    };

    onSave(item);
    toast.success('Machine details saved successfully');
  };

  const handleItemSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const item = {
      id: Date.now().toString(),
      type: 'item',
      companyName,
      ...itemData,
      notes,
      createdAt: new Date().toISOString()
    };

    onSave(item);
    toast.success('Item added successfully');
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 pb-20">
      <div className="max-w-md mx-auto space-y-4">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900">Add Item / Machine</h1>
            <p className="text-sm text-gray-600">{companyName}</p>
          </div>
          <Button onClick={onBack} variant="outline" size="sm">
            <ArrowLeft className="w-4 h-4 mr-1" />
            Back
          </Button>
        </div>

        <Tabs defaultValue="machine" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="machine">Machine Details</TabsTrigger>
            <TabsTrigger value="item">Add Item</TabsTrigger>
          </TabsList>

          <TabsContent value="machine" className="space-y-4">
            <Card className="p-6">
              <form onSubmit={handleMachineSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="m-gauge" className="text-sm">Enter Gauge</Label>
                    <Input
                      id="m-gauge"
                      type="text"
                      value={machineData.gauge}
                      onChange={(e) => setMachineData({ ...machineData, gauge: e.target.value })}
                      placeholder="Gauge"
                      className="mt-1 bg-amber-50"
                    />
                  </div>

                  <div>
                    <Label htmlFor="m-address" className="text-sm">Enter Address</Label>
                    <Input
                      id="m-address"
                      type="text"
                      value={machineData.address}
                      onChange={(e) => setMachineData({ ...machineData, address: e.target.value })}
                      placeholder="Address"
                      className="mt-1 bg-amber-50"
                    />
                  </div>

                  <div>
                    <Label htmlFor="m-turns" className="text-sm">Enter Turns</Label>
                    <Input
                      id="m-turns"
                      type="text"
                      value={machineData.turns}
                      onChange={(e) => setMachineData({ ...machineData, turns: e.target.value })}
                      placeholder="Turns"
                      className="mt-1 bg-amber-50"
                    />
                  </div>

                  <div>
                    <Label htmlFor="m-length" className="text-sm">Enter Length</Label>
                    <Input
                      id="m-length"
                      type="text"
                      value={machineData.length}
                      onChange={(e) => setMachineData({ ...machineData, length: e.target.value })}
                      placeholder="Length"
                      className="mt-1 bg-amber-50"
                    />
                  </div>

                  <div>
                    <Label htmlFor="m-price" className="text-sm">Enter Price</Label>
                    <Input
                      id="m-price"
                      type="number"
                      step="0.01"
                      value={machineData.price}
                      onChange={(e) => setMachineData({ ...machineData, price: e.target.value })}
                      placeholder="Price"
                      className="mt-1 bg-amber-50"
                    />
                  </div>

                  <div>
                    <Label htmlFor="m-pcs" className="text-sm">Enter PCS / Qty</Label>
                    <Input
                      id="m-pcs"
                      type="text"
                      value={machineData.pcsQty}
                      onChange={(e) => setMachineData({ ...machineData, pcsQty: e.target.value })}
                      placeholder="PCS / Qty"
                      className="mt-1 bg-amber-50"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="m-notes" className="text-sm">Add Note (Optional)</Label>
                  <Textarea
                    id="m-notes"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Enter notes..."
                    className="mt-1 bg-green-50"
                    rows={3}
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full bg-teal-500 hover:bg-teal-600 text-white"
                >
                  <Save className="w-4 h-4 mr-2" />
                  Save Machine Details
                </Button>
              </form>
            </Card>
          </TabsContent>

          <TabsContent value="item" className="space-y-4">
            <Card className="p-6">
              <form onSubmit={handleItemSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="i-gauge" className="text-sm">Enter Gauge</Label>
                    <Input
                      id="i-gauge"
                      type="text"
                      value={itemData.gauge}
                      onChange={(e) => setItemData({ ...itemData, gauge: e.target.value })}
                      placeholder="Gauge"
                      className="mt-1 bg-amber-50"
                    />
                  </div>

                  <div>
                    <Label htmlFor="i-gear" className="text-sm">Enter A Gear</Label>
                    <Input
                      id="i-gear"
                      type="text"
                      value={itemData.gear}
                      onChange={(e) => setItemData({ ...itemData, gear: e.target.value })}
                      placeholder="A Gear"
                      className="mt-1 bg-amber-50"
                    />
                  </div>

                  <div>
                    <Label htmlFor="i-bgear" className="text-sm">Enter B-Gear</Label>
                    <Input
                      id="i-bgear"
                      type="text"
                      value={itemData.bGear}
                      onChange={(e) => setItemData({ ...itemData, bGear: e.target.value })}
                      placeholder="B-Gear"
                      className="mt-1 bg-amber-50"
                    />
                  </div>

                  <div>
                    <Label htmlFor="i-od" className="text-sm">Enter OD</Label>
                    <Input
                      id="i-od"
                      type="text"
                      value={itemData.od}
                      onChange={(e) => setItemData({ ...itemData, od: e.target.value })}
                      placeholder="OD"
                      className="mt-1 bg-amber-50"
                    />
                  </div>

                  <div>
                    <Label htmlFor="i-turn" className="text-sm">Enter Turn</Label>
                    <Input
                      id="i-turn"
                      type="text"
                      value={itemData.turn}
                      onChange={(e) => setItemData({ ...itemData, turn: e.target.value })}
                      placeholder="Turn"
                      className="mt-1 bg-amber-50"
                    />
                  </div>

                  <div>
                    <Label htmlFor="i-length" className="text-sm">Enter Length</Label>
                    <Input
                      id="i-length"
                      type="text"
                      value={itemData.length}
                      onChange={(e) => setItemData({ ...itemData, length: e.target.value })}
                      placeholder="Length"
                      className="mt-1 bg-amber-50"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="i-notes" className="text-sm">Add Note (Optional)</Label>
                  <Textarea
                    id="i-notes"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Enter notes..."
                    className="mt-1 bg-green-50"
                    rows={3}
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full bg-teal-500 hover:bg-teal-600 text-white"
                >
                  <Save className="w-4 h-4 mr-2" />
                  Add Item
                </Button>
              </form>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
