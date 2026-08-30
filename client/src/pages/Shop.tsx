import { useState } from "react";
import { ShoppingCart, Package } from "lucide-react";
import StudentNavbar from "@/components/StudentNavbar";
import { SHOP_ITEMS, INVENTORY_ITEMS } from "@/lib/mockData";
import { useAuth } from "@/contexts/AuthContext";
import { toast } from "sonner";

export default function Shop() {
  const { user, editProfile } = useAuth();
  const [activeTab, setActiveTab] = useState("Loja");
  const inventory = user?.inventory ?? INVENTORY_ITEMS;
  const ownedIds = inventory.map(item => item.id);

  const handleBuy = (item: typeof SHOP_ITEMS[0]) => {
    if (!user || !editProfile) {
      toast.error("Você precisa estar logado para comprar itens.");
      return;
    }

    if (user.coins < item.price) {
      toast.error("Moedas insuficientes! Continue completando atividades para ganhar mais.");
      return;
    }

    const existing = inventory.find(entry => entry.id === item.id);
    if (existing) {
      toast.info("Você já comprou este item!");
      return;
    }

    const nextInventory = [...inventory, {
      id: item.id,
      name: item.name,
      description: item.description,
      emoji: item.emoji ?? "🎁",
      quantity: 1,
    }];

    editProfile({
      coins: user.coins - item.price,
      inventory: nextInventory,
    });

    toast.success(`${item.name} adquirido com sucesso! 🎉`);
  };

  return (
    <div className="min-h-screen" style={{ background: "var(--eq-bg)" }}>
      <StudentNavbar />

      <div className="pt-20 max-w-5xl mx-auto p-4 md:p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-black text-black dark:text-white" style={{ fontFamily: "'Fredoka One', cursive" }}>
            Loja de <span style={{ color: "var(--eq-gold)" }}>Recompensas</span>
          </h1>
          <div className="flex items-center gap-2 px-4 py-2 rounded-full" style={{ background: "rgba(245,197,24,0.15)", border: "1px solid rgba(245,197,24,0.3)" }}>
            <span className="text-xl">🪙</span>
            <span className="font-black text-lg" style={{ color: "var(--eq-gold)" }}>{user?.coins ?? 0}</span>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-4 mb-6 border-b border-black dark:border-white/10 pb-2">
          {["Loja", "Inventário"].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`font-bold text-sm pb-2 transition-colors relative ${activeTab === tab ? "text-black dark:text-white" : "text-black dark:text-black dark:text-white hover:text-black dark:text-black dark:text-white"}`}
            >
              {tab}
              {activeTab === tab && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 rounded-full" style={{ background: "linear-gradient(90deg, #ff8c00, #ff4b8b)" }} />
              )}
            </button>
          ))}
        </div>

        {activeTab === "Loja" && (
          <>
            {/* Streaming Services */}
            <h2 className="font-bold text-black dark:text-white mb-3">Serviços de Streaming</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 mb-6">
              {SHOP_ITEMS.filter(i => !i.emoji).map(item => (
                <div key={item.id} className="rounded-2xl overflow-hidden" style={{ background: "var(--eq-card)", border: "1px solid var(--eq-border)" }}>
                  <div className="h-24 flex items-center justify-center p-4" style={{ background: item.bg + "22" }}>
                    <img src={item.image} alt={item.name} className="max-h-16 max-w-full object-contain" />
                  </div>
                  <div className="p-3">
                    <p className="font-bold text-black dark:text-white text-sm">{item.name}</p>
                    <p className="text-xs text-black dark:text-black dark:text-white mb-2">{item.description}</p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1">
                        <span className="text-sm">🪙</span>
                        <span className="font-bold text-sm" style={{ color: "var(--eq-gold)" }}>{item.price}</span>
                      </div>
                      <button
                        onClick={() => handleBuy(item)}
                        className={`px-3 py-1 rounded-full text-xs font-bold text-black dark:text-white transition-all ${ownedIds.includes(item.id) ? "opacity-50" : "btn-gradient hover:scale-105"}`}
                      >
                        {ownedIds.includes(item.id) ? "Comprado" : "Comprar"}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Stickers */}
            <h2 className="font-bold text-black dark:text-white mb-3">Figurinhas da Capivara</h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {SHOP_ITEMS.filter(i => i.emoji).map(item => (
                <div key={item.id} className="rounded-2xl overflow-hidden" style={{ background: "var(--eq-card)", border: "1px solid var(--eq-border)" }}>
                  <div className="h-20 flex items-center justify-center text-5xl" style={{ background: item.bg + "22" }}>
                    {item.emoji}
                  </div>
                  <div className="p-3">
                    <p className="font-bold text-black dark:text-white text-xs">{item.name}</p>
                    <p className="text-xs text-black dark:text-black dark:text-white mb-2">{item.description}</p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1">
                        <span className="text-xs">🪙</span>
                        <span className="font-bold text-xs" style={{ color: "var(--eq-gold)" }}>{item.price}</span>
                      </div>
                      <button
                        onClick={() => handleBuy(item)}
                        className={`px-2 py-1 rounded-full text-xs font-bold text-black dark:text-white ${ownedIds.includes(item.id) ? "opacity-50" : "btn-gradient"}`}
                      >
                        {ownedIds.includes(item.id) ? "✓" : "Comprar"}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {activeTab === "Inventário" && (
          <div>
            {(user?.inventory ?? INVENTORY_ITEMS).length === 0 ? (
              <div className="text-center py-12">
                <Package size={48} className="mx-auto mb-3 text-black dark:text-white/20" />
                <p className="text-black dark:text-black dark:text-white">Seu inventário está vazio. Compre itens na loja!</p>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                {(user?.inventory ?? INVENTORY_ITEMS).map(item => (
                  <div key={item.id} className="p-4 rounded-2xl" style={{ background: "var(--eq-card)", border: "1px solid var(--eq-border)" }}>
                    <div className="text-4xl mb-2 text-center">{item.emoji}</div>
                    <p className="font-bold text-black dark:text-white text-sm text-center">{item.name}</p>
                    <p className="text-xs text-black dark:text-black dark:text-white text-center">{item.description}</p>
                    {item.quantity > 1 && (
                      <p className="text-xs text-center mt-1" style={{ color: "var(--eq-gold)" }}>x{item.quantity}</p>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
