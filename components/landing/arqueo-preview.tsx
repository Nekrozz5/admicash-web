"use client";

import { useState } from "react";
import { Banknote, EyeOff, QrCode, RotateCcw } from "lucide-react";

type Metodo = "efectivo" | "qr";

interface Venta {
  id: number;
  producto: string;
  monto: number;
  metodo: Metodo;
}

const VENTAS_INICIALES: Venta[] = [
  { id: 1, producto: "Capuccino + salteña", monto: 26, metodo: "efectivo" },
  { id: 2, producto: "Café americano", monto: 14, metodo: "qr" },
  { id: 3, producto: "Combo desayuno", monto: 38, metodo: "qr" },
];

const PRODUCTOS_RAPIDOS = [
  { nombre: "Café latte", precio: 18 },
  { nombre: "Empanada", precio: 9 },
  { nombre: "Combo mesa", precio: 42 },
];

const FONDO_INICIAL = 150;

function formatBs(valor: number) {
  return `Bs ${valor.toFixed(2)}`;
}

export function ArqueoPreview() {
  const [ventas, setVentas] = useState<Venta[]>(VENTAS_INICIALES);
  const [metodoActivo, setMetodoActivo] = useState<Metodo>("efectivo");

  const totalEfectivoVentas = ventas
    .filter((v) => v.metodo === "efectivo")
    .reduce((acc, v) => acc + v.monto, 0);

  const totalQr = ventas
    .filter((v) => v.metodo === "qr")
    .reduce((acc, v) => acc + v.monto, 0);

  const efectivoEsperado = FONDO_INICIAL + totalEfectivoVentas;
  const totalGeneral = totalEfectivoVentas + totalQr;
  const movimientosVisibles = ventas.slice(0, 4);

  function registrarVenta(producto: string, monto: number) {
    setVentas((prev) => [
      { id: Date.now() + Math.random(), producto, monto, metodo: metodoActivo },
      ...prev,
    ]);
  }

  function reiniciar() {
    setVentas(VENTAS_INICIALES);
    setMetodoActivo("efectivo");
  }

  return (
    <div
      className="overflow-hidden rounded-2xl border border-border bg-white shadow-[0_18px_50px_-24px_rgba(4,38,56,0.22)]"
      aria-label="Simulación ilustrativa de registro de ventas y cierre de turno"
    >
      {/* Barra superior del turno */}
      <div className="flex items-center justify-between border-b border-border px-5 py-3.5">
        <div>
          <div className="flex items-center gap-2">
            <p className="text-sm font-semibold text-ink">Ejemplo de turno</p>
            <span className="rounded-full bg-paper px-2 py-0.5 text-[11px] font-medium text-ink-muted ring-1 ring-border">
              Simulación ilustrativa
            </span>
          </div>
          <p className="mt-0.5 text-xs text-ink-muted">
            Fondo inicial: <span className="tabular-nums font-medium">{formatBs(FONDO_INICIAL)}</span>
          </p>
        </div>
        <button
          type="button"
          onClick={reiniciar}
          className="inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium text-ink-muted transition-colors hover:bg-muted hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          title="Reiniciar simulación"
        >
          <RotateCcw className="size-3.5" aria-hidden="true" />
          Reiniciar
        </button>
      </div>

      {/* Totales esperados separados Efectivo vs QR */}
      <div className="grid grid-cols-2 divide-x divide-border border-b border-border">
        <div className="bg-emerald-soft/45 p-5">
          <div className="flex items-center gap-2 text-emerald-brand-dark">
            <Banknote className="size-4 shrink-0" aria-hidden="true" />
            <span className="text-xs font-semibold">Efectivo esperado</span>
          </div>
          <p className="mt-2 text-2xl font-bold tracking-tight text-ink tabular-nums sm:text-3xl">
            {formatBs(efectivoEsperado)}
          </p>
          <p className="mt-1 text-xs text-ink-muted tabular-nums">
            Ventas: {formatBs(totalEfectivoVentas)}
          </p>
        </div>

        <div className="bg-cobalt-soft/45 p-5">
          <div className="flex items-center gap-2 text-cobalt-qr">
            <QrCode className="size-4 shrink-0" aria-hidden="true" />
            <span className="text-xs font-semibold">QR registrados</span>
          </div>
          <p className="mt-2 text-2xl font-bold tracking-tight text-ink tabular-nums sm:text-3xl">
            {formatBs(totalQr)}
          </p>
          <p className="mt-1 text-xs text-ink-muted">
            Por conciliar con tu banco
          </p>
        </div>
      </div>

      {/* Controles interactivos para probar */}
      <div className="border-b border-border bg-paper/70 px-5 py-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs font-medium text-ink-muted">
            Simula una venta para ver el cálculo:
          </p>
          <div
            className="inline-flex rounded-lg border border-border bg-white p-0.5"
            role="group"
            aria-label="Seleccionar método de pago"
          >
            <button
              type="button"
              onClick={() => setMetodoActivo("efectivo")}
              className={`rounded-md px-2.5 py-1 text-xs font-semibold transition-colors ${
                metodoActivo === "efectivo"
                  ? "bg-emerald-brand text-white"
                  : "text-ink-muted hover:text-ink"
              }`}
            >
              Efectivo
            </button>
            <button
              type="button"
              onClick={() => setMetodoActivo("qr")}
              className={`rounded-md px-2.5 py-1 text-xs font-semibold transition-colors ${
                metodoActivo === "qr"
                  ? "bg-cobalt-qr text-white"
                  : "text-ink-muted hover:text-ink"
              }`}
            >
              QR
            </button>
          </div>
        </div>

        <div className="mt-3 grid grid-cols-3 gap-2">
          {PRODUCTOS_RAPIDOS.map((item) => (
            <button
              key={item.nombre}
              type="button"
              onClick={() => registrarVenta(item.nombre, item.precio)}
              className="flex flex-col items-start rounded-lg border border-border bg-white px-3 py-2 text-left transition-colors hover:border-ink/30 hover:bg-muted/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <span className="text-xs font-semibold text-ink">
                + {item.nombre}
              </span>
              <span className="text-xs text-ink-muted tabular-nums">
                {formatBs(item.precio)}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Últimos movimientos */}
      <div className="px-5 py-3.5">
        <div className="mb-2 flex items-center justify-between text-[11px] text-ink-muted">
          <span>
            Mostrando últimos {movimientosVisibles.length} de {ventas.length} movimientos
          </span>
          <span className="tabular-nums">Total ventas: {formatBs(totalGeneral)}</span>
        </div>
        <ul className="max-h-32 space-y-2 overflow-y-auto pr-1">
          {movimientosVisibles.map((venta) => (
            <li
              key={venta.id}
              className="flex items-center justify-between text-sm"
            >
              <div className="flex items-center gap-2.5 truncate">
                <span
                  className={`size-2 shrink-0 rounded-full ${
                    venta.metodo === "efectivo"
                      ? "bg-emerald-brand"
                      : "bg-cobalt-qr"
                  }`}
                  aria-hidden="true"
                />
                <span className="truncate text-ink">{venta.producto}</span>
              </div>
              <div className="ml-3 flex shrink-0 items-center gap-2">
                <span
                  className={`rounded px-1.5 py-0.5 text-[11px] font-medium ${
                    venta.metodo === "efectivo"
                      ? "bg-emerald-soft text-emerald-brand-dark"
                      : "bg-cobalt-soft text-cobalt-qr"
                  }`}
                >
                  {venta.metodo === "efectivo" ? "Efectivo" : "QR"}
                </span>
                <span className="w-16 text-right font-medium text-ink tabular-nums">
                  {formatBs(venta.monto)}
                </span>
              </div>
            </li>
          ))}
        </ul>
      </div>

      {/* Pie explicando arqueo ciego real */}
      <div className="flex items-center justify-between gap-3 border-t border-border bg-ink px-5 py-3 text-white">
        <span className="inline-flex items-center gap-1.5 text-xs text-emerald-200">
          <EyeOff className="size-4 shrink-0" aria-hidden="true" />
          En AdmiCash real, el cajero declara el efectivo en arqueo ciego
        </span>
      </div>
    </div>
  );
}
