import { useState } from "react";
import { Check, ChevronsUpDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command";

type OpcionProducto = { id: number; nombre: string; precio_unitario: number; disponibles?: number };

type Props = {
  value: string;
  onChange: (value: string) => void;
  productos: OpcionProducto[];
  formatoMoneda: (valor: number) => string;
  mostrarDisponibilidad?: boolean;
  className?: string;
};

export default function SelectorProducto({ value, onChange, productos, formatoMoneda, mostrarDisponibilidad = false, className = "" }: Props) {
  const [abierto, setAbierto] = useState(false);
  const seleccionado = productos.find((p) => String(p.id) === String(value));
  const etiqueta = (p: OpcionProducto) => `${p.nombre} · ${mostrarDisponibilidad ? `Disp: ${p.disponibles} · ` : ""}${formatoMoneda(Number(p.precio_unitario))}`;

  return (
    <div className={className}>
      <Popover open={abierto} onOpenChange={setAbierto}>
        <PopoverTrigger asChild>
          <Button type="button" variant="outline" role="combobox" aria-expanded={abierto} className="w-full justify-between font-normal min-w-0">
            <span className="truncate text-left">{seleccionado ? etiqueta(seleccionado) : "Seleccionar producto"}</span>
            <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
          </Button>
        </PopoverTrigger>
        <PopoverContent align="start" className="w-[var(--radix-popover-trigger-width)] p-0">
          <Command>
            <CommandInput placeholder="Buscar producto..." />
            <CommandList>
              <CommandEmpty>No se encontraron productos.</CommandEmpty>
              <CommandGroup>
                {productos.map((p) => (
                  <CommandItem key={p.id} value={`${p.nombre} ${p.id}`} onSelect={() => { onChange(String(p.id)); setAbierto(false); }}>
                    <Check className={`mr-2 h-4 w-4 shrink-0 ${String(value) === String(p.id) ? "opacity-100" : "opacity-0"}`} />
                    <span className="truncate">{etiqueta(p)}</span>
                  </CommandItem>
                ))}
              </CommandGroup>
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>
    </div>
  );
}
