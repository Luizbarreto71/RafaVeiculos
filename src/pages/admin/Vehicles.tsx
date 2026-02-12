import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Plus, Search, Edit2, Trash2, Eye, Upload, X, Loader2, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Vehicle } from '@/data/vehicles';
import { toast } from 'sonner';
import { Link } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';

const Vehicles = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [newVehicle, setNewVehicle] = useState<Partial<Vehicle>>({
    make: '',
    model: '',
    year: new Date().getFullYear(),
    mileage: 0,
    engine: '',
    transmission: 'Automático',
    price: 0,
    description: '',
    images: [],
    status: 'Disponível',
    viewCount: 0,
    featured: false,
  });

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    
    if (files.length === 0) return;

    // Converter arquivos para URLs (data URLs para preview)
    files.forEach((file) => {
      if (file.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onloadend = () => {
          const imageUrl = reader.result as string;
          setNewVehicle((prev) => ({
            ...prev,
            images: [...(prev.images || []), imageUrl],
          }));
        };
        reader.readAsDataURL(file);
      }
    });
  };

  const handleRemoveImage = (indexToRemove: number) => {
    setNewVehicle((prev) => ({
      ...prev,
      images: (prev.images || []).filter((_, index) => index !== indexToRemove),
    }));
  };

  const handleSetCoverImage = (index: number) => {
    setNewVehicle((prev) => {
      const images = [...(prev.images || [])];
      if (images.length > 0 && index < images.length) {
        // Mover a imagem selecionada para a primeira posição
        const [selectedImage] = images.splice(index, 1);
        images.unshift(selectedImage);
      }
      return {
        ...prev,
        images,
      };
    });
  };

  // Carregar veículos do banco de dados
  useEffect(() => {
    loadVehicles();
  }, []);

  const loadVehicles = async () => {
    try {
      setIsLoading(true);
      const { data, error } = await supabase
        .from('vehicles')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) {
        console.error('Erro ao carregar veículos:', error);
        toast.error('Erro ao carregar veículos');
        return;
      }

      // Converter dados do banco para o formato Vehicle
      const formattedVehicles: Vehicle[] = (data || []).map((v: any) => ({
        id: v.id,
        make: v.make,
        model: v.model,
        year: v.year,
        mileage: v.mileage || 0,
        engine: v.engine || '',
        transmission: v.transmission,
        price: parseFloat(v.price) || 0,
        description: v.description || '',
        images: v.images || ['/placeholder.svg'],
        status: v.status,
        viewCount: v.view_count || 0,
        featured: v.featured || false,
      }));

      setVehicles(formattedVehicles);
    } catch (error) {
      console.error('Erro ao carregar veículos:', error);
      toast.error('Erro ao carregar veículos');
    } finally {
      setIsLoading(false);
    }
  };

  const filteredVehicles = vehicles.filter(
    (v) =>
      v.make.toLowerCase().includes(searchTerm.toLowerCase()) ||
      v.model.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleDelete = async (id: string) => {
    if (!confirm('Tem certeza que deseja remover este veículo?')) {
      return;
    }

    try {
      const { error } = await supabase
        .from('vehicles')
        .delete()
        .eq('id', id);

      if (error) {
        console.error('Erro ao remover veículo:', error);
        toast.error('Erro ao remover veículo');
        return;
      }

      setVehicles(vehicles.filter((v) => v.id !== id));
      toast.success('Veículo removido com sucesso!');
    } catch (error) {
      console.error('Erro ao remover veículo:', error);
      toast.error('Erro ao remover veículo');
    }
  };

  const handleAddVehicle = async () => {
    // Validação básica
    if (!newVehicle.make || !newVehicle.model || !newVehicle.year || !newVehicle.price) {
      toast.error('Preencha todos os campos obrigatórios!');
      return;
    }

    try {
      setIsSubmitting(true);

      // Preparar dados para inserção no banco
      const vehicleData = {
        make: newVehicle.make!,
        model: newVehicle.model!,
        year: newVehicle.year!,
        mileage: newVehicle.mileage || 0,
        engine: newVehicle.engine || '',
        transmission: (newVehicle.transmission || 'Automático') as 'Automático' | 'Manual',
        price: newVehicle.price!.toString(),
        description: newVehicle.description || '',
        images: newVehicle.images && newVehicle.images.length > 0 
          ? newVehicle.images 
          : ['/placeholder.svg'],
        status: (newVehicle.status || 'Disponível') as 'Disponível' | 'Vendido',
        view_count: 0,
        featured: newVehicle.featured || false,
      };

      const { data, error } = await supabase
        .from('vehicles')
        .insert([vehicleData])
        .select()
        .single();

      if (error) {
        console.error('Erro ao adicionar veículo:', error);
        toast.error('Erro ao adicionar veículo. Verifique se o banco está conectado.');
        return;
      }

      // Converter resposta do banco para formato Vehicle
      const newVehicleFormatted: Vehicle = {
        id: data.id,
        make: data.make,
        model: data.model,
        year: data.year,
        mileage: data.mileage || 0,
        engine: data.engine || '',
        transmission: data.transmission,
        price: parseFloat(data.price) || 0,
        description: data.description || '',
        images: data.images || ['/placeholder.svg'],
        status: data.status,
        viewCount: data.view_count || 0,
        featured: data.featured || false,
      };

      // Verificar se o status está correto
      console.log('Veículo adicionado:', {
        id: newVehicleFormatted.id,
        status: newVehicleFormatted.status,
        featured: newVehicleFormatted.featured,
        make: newVehicleFormatted.make,
        model: newVehicleFormatted.model
      });

      setVehicles([newVehicleFormatted, ...vehicles]);
      toast.success(`Veículo adicionado com sucesso! ${newVehicleFormatted.status === 'Disponível' ? 'Ele aparecerá no catálogo.' : 'Lembre-se de alterar o status para "Disponível" para aparecer no catálogo.'}`);
      setIsDialogOpen(false);
      
      // Resetar formulário
      setNewVehicle({
        make: '',
        model: '',
        year: new Date().getFullYear(),
        mileage: 0,
        engine: '',
        transmission: 'Automático',
        price: 0,
        description: '',
        images: [],
        status: 'Disponível',
        viewCount: 0,
        featured: false,
      });
    } catch (error) {
      console.error('Erro ao adicionar veículo:', error);
      toast.error('Erro ao adicionar veículo. Verifique se o banco está conectado.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-display font-bold text-foreground">
            Veículos
          </h1>
          <p className="text-muted-foreground">
            Gerencie o estoque de veículos
          </p>
        </div>
        <Button 
          className="btn-gold"
          onClick={() => setIsDialogOpen(true)}
        >
          <Plus className="w-4 h-4 mr-2" />
          Adicionar Veículo
        </Button>
      </div>

      {/* Dialog para Adicionar Veículo */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Adicionar Novo Veículo</DialogTitle>
            <DialogDescription>
              Preencha as informações do veículo para adicioná-lo ao catálogo.
            </DialogDescription>
          </DialogHeader>
          
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="make">Marca *</Label>
                <Input
                  id="make"
                  value={newVehicle.make}
                  onChange={(e) => setNewVehicle({ ...newVehicle, make: e.target.value })}
                  placeholder="Ex: Toyota"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="model">Modelo *</Label>
                <Input
                  id="model"
                  value={newVehicle.model}
                  onChange={(e) => setNewVehicle({ ...newVehicle, model: e.target.value })}
                  placeholder="Ex: Corolla"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="year">Ano *</Label>
                <Input
                  id="year"
                  type="number"
                  value={newVehicle.year}
                  onChange={(e) => setNewVehicle({ ...newVehicle, year: parseInt(e.target.value) || 0 })}
                  placeholder="2024"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="mileage">Quilometragem</Label>
                <Input
                  id="mileage"
                  type="number"
                  value={newVehicle.mileage}
                  onChange={(e) => setNewVehicle({ ...newVehicle, mileage: parseInt(e.target.value) || 0 })}
                  placeholder="0"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="engine">Motor</Label>
                <Input
                  id="engine"
                  value={newVehicle.engine}
                  onChange={(e) => setNewVehicle({ ...newVehicle, engine: e.target.value })}
                  placeholder="Ex: 2.0"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="transmission">Transmissão</Label>
                <Select
                  value={newVehicle.transmission}
                  onValueChange={(value: 'Automático' | 'Manual') => 
                    setNewVehicle({ ...newVehicle, transmission: value })
                  }
                >
                  <SelectTrigger id="transmission">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Automático">Automático</SelectItem>
                    <SelectItem value="Manual">Manual</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="price">Preço *</Label>
              <Input
                id="price"
                type="number"
                step="0.01"
                value={newVehicle.price}
                onChange={(e) => setNewVehicle({ ...newVehicle, price: parseFloat(e.target.value) || 0 })}
                placeholder="0.00"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="status">Status</Label>
                <Select
                  value={newVehicle.status}
                  onValueChange={(value: 'Disponível' | 'Vendido') => 
                    setNewVehicle({ ...newVehicle, status: value })
                  }
                >
                  <SelectTrigger id="status">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Disponível">Disponível</SelectItem>
                    <SelectItem value="Vendido">Vendido</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <Label>Opções</Label>
                <div className="flex flex-col gap-2 pt-2">
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="featured"
                      checked={newVehicle.featured || false}
                      onCheckedChange={(checked) => 
                        setNewVehicle({ ...newVehicle, featured: checked === true })
                      }
                    />
                    <label
                      htmlFor="featured"
                      className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                    >
                      Marcar como Destaque (aparece na home)
                    </label>
                  </div>
                  <p className="text-xs text-muted-foreground ml-6">
                    Todos os veículos com status "Disponível" aparecem automaticamente no catálogo.
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="images">Fotos do Veículo</Label>
              <div className="space-y-3">
                <div className="flex items-center justify-center w-full">
                  <label
                    htmlFor="image-upload"
                    className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-border rounded-lg cursor-pointer hover:bg-muted/50 transition-colors"
                  >
                    <div className="flex flex-col items-center justify-center pt-5 pb-6">
                      <Upload className="w-8 h-8 mb-2 text-muted-foreground" />
                      <p className="mb-2 text-sm text-muted-foreground">
                        <span className="font-semibold">Clique para fazer upload</span> ou arraste as imagens
                      </p>
                      <p className="text-xs text-muted-foreground">
                        PNG, JPG, GIF até 10MB
                      </p>
                    </div>
                    <input
                      id="image-upload"
                      type="file"
                      className="hidden"
                      multiple
                      accept="image/*"
                      onChange={handleImageUpload}
                    />
                  </label>
                </div>
                
                {/* Preview das imagens */}
                {newVehicle.images && newVehicle.images.length > 0 && (
                  <div className="space-y-2">
                    <p className="text-xs text-muted-foreground">
                      A primeira imagem será usada como capa. Clique na estrela para definir como capa.
                    </p>
                    <div className="grid grid-cols-3 gap-3">
                      {newVehicle.images.map((image, index) => (
                        <div key={index} className="relative group">
                          <img
                            src={image}
                            alt={`Preview ${index + 1}`}
                            className={`w-full h-24 object-cover rounded-lg border-2 ${
                              index === 0 
                                ? 'border-primary ring-2 ring-primary/50' 
                                : 'border-border'
                            }`}
                          />
                          {/* Badge de capa */}
                          {index === 0 && (
                            <div className="absolute top-1 left-1 px-2 py-0.5 bg-primary text-primary-foreground text-xs font-medium rounded flex items-center gap-1">
                              <Star className="w-3 h-3 fill-current" />
                              Capa
                            </div>
                          )}
                          {/* Botões de ação */}
                          <div className="absolute top-1 right-1 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                            {index !== 0 && (
                              <button
                                type="button"
                                onClick={() => handleSetCoverImage(index)}
                                className="p-1 bg-primary text-primary-foreground rounded-full hover:bg-primary/80 transition-colors"
                                title="Definir como capa"
                              >
                                <Star className="w-3 h-3" />
                              </button>
                            )}
                            <button
                              type="button"
                              onClick={() => handleRemoveImage(index)}
                              className="p-1 bg-destructive text-white rounded-full hover:bg-destructive/80 transition-colors"
                              title="Remover imagem"
                            >
                              <X className="w-3 h-3" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Descrição</Label>
              <textarea
                id="description"
                rows={4}
                value={newVehicle.description}
                onChange={(e) => setNewVehicle({ ...newVehicle, description: e.target.value })}
                className="w-full px-3 py-2 bg-card border border-border rounded-md text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder="Descreva o veículo..."
              />
            </div>
          </div>

          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setIsDialogOpen(false)}
            >
              Cancelar
            </Button>
            <Button
              className="btn-gold"
              onClick={handleAddVehicle}
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Salvando...
                </>
              ) : (
                'Adicionar Veículo'
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Search */}
      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input
          type="text"
          placeholder="Buscar veículos..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="pl-10 bg-card border-border"
        />
      </div>

      {/* Vehicles Table */}
      <div className="glass-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-muted/50">
              <tr>
                <th className="text-left py-4 px-4 text-sm font-medium text-muted-foreground">
                  Veículo
                </th>
                <th className="text-left py-4 px-4 text-sm font-medium text-muted-foreground">
                  Ano
                </th>
                <th className="text-left py-4 px-4 text-sm font-medium text-muted-foreground">
                  Km
                </th>
                <th className="text-left py-4 px-4 text-sm font-medium text-muted-foreground">
                  Preço
                </th>
                <th className="text-left py-4 px-4 text-sm font-medium text-muted-foreground">
                  Status
                </th>
                <th className="text-left py-4 px-4 text-sm font-medium text-muted-foreground">
                  Views
                </th>
                <th className="text-right py-4 px-4 text-sm font-medium text-muted-foreground">
                  Ações
                </th>
              </tr>
            </thead>
            <tbody>
              {isLoading ? (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-muted-foreground">
                    <div className="flex items-center justify-center gap-2">
                      <Loader2 className="w-5 h-5 animate-spin" />
                      <span>Carregando veículos...</span>
                    </div>
                  </td>
                </tr>
              ) : filteredVehicles.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-muted-foreground">
                    Nenhum veículo encontrado.
                  </td>
                </tr>
              ) : (
                filteredVehicles.map((vehicle, index) => (
                  <motion.tr
                    key={vehicle.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: index * 0.05 }}
                    className="border-t border-border/50 hover:bg-muted/30 transition-colors"
                  >
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={vehicle.images[0]}
                          alt={vehicle.model}
                          className="w-16 h-12 rounded-lg object-cover"
                        />
                        <div>
                          <p className="font-medium text-foreground">
                            {vehicle.make} {vehicle.model}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {vehicle.transmission}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-4 text-muted-foreground">
                      {vehicle.year}
                    </td>
                    <td className="py-4 px-4 text-muted-foreground">
                      {vehicle.mileage.toLocaleString('pt-BR')} km
                    </td>
                    <td className="py-4 px-4 text-foreground font-medium">
                      R$ {vehicle.price.toLocaleString('pt-BR')}
                    </td>
                    <td className="py-4 px-4">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-medium ${
                          vehicle.status === 'Disponível'
                            ? 'bg-green-500/20 text-green-500'
                            : 'bg-red-500/20 text-red-500'
                        }`}
                      >
                        {vehicle.status}
                      </span>
                    </td>
                    <td className="py-4 px-4 text-muted-foreground">
                      {vehicle.viewCount}
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex items-center justify-end gap-2">
                        <Link
                          to={`/veiculo/${vehicle.id}`}
                          className="p-2 text-muted-foreground hover:text-foreground transition-colors"
                        >
                          <Eye className="w-4 h-4" />
                        </Link>
                        <button className="p-2 text-muted-foreground hover:text-primary transition-colors">
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(vehicle.id)}
                          className="p-2 text-muted-foreground hover:text-destructive transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </motion.tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Vehicles;
