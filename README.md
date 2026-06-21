# 🕸️ Graph Algorithm Visualizer

Dijkstra, Bellman-Ford, Prim ve Kruskal algoritmalarını canvas üzerinde **interaktif olarak çizip çalıştırabileceğiniz**, tamamen tarayıcı tabanlı bir graf algoritması görselleştiricisi. Kendi grafınızı fare ile oluşturun, algoritmayı seçin ve adım adım nasıl çalıştığını canlı izleyin.

## ✨ Özellikler

### 🖱️ İnteraktif Graf Editörü
- Canvas üzerine tıklayarak **düğüm (node) ekleme**
- İki düğüm seçip ağırlık girerek **kenar (edge) ekleme**
- **Başlangıç düğümü** seçimi
- Düğüm veya kenar **silme**
- Düğümleri **sürükleyerek** yeniden konumlandırma
- **Yönlü / yönsüz (directed/undirected)** graf geçişi

### 🧮 Desteklenen Algoritmalar

| Algoritma | Graf Türü | Görselleştirme |
|---|---|---|
| **Dijkstra** | Yönlü/yönsüz, negatif ağırlıksız | Adım adım mesafe tablosu, en kısa yol vurgusu |
| **Bellman-Ford** | Negatif ağırlıklı kenarları destekler | Relaxation tablosu, **negatif cycle tespiti** |
| **Prim (MST)** | Yalnızca yönsüz | Adım adım MST kenar listesi + toplam ağırlık |
| **Kruskal (MST)** | Yalnızca yönsüz | Union-Find tabanlı, kenar değerlendirme tablosu (✅/❌) |

Her algoritma çalışırken kenarlar renk koduyla durumunu gösterir: turuncu (inceleniyor), yeşil (başarılı/MST'ye dahil), kırmızı (reddedildi/cycle).

### 🛡️ Akıllı Doğrulamalar
- Dijkstra'da negatif ağırlık girişi engellenir
- Kruskal/Prim yönlü graf üzerinde çalıştırılmaya çalışılırsa kullanıcı uyarılır (Prim otomatik olarak yönsüze çevirir)
- Algoritma başlatılmadan önce başlangıç düğümü seçilmemişse uyarı verilir

## 🛠️ Teknoloji

Saf **HTML / CSS / JavaScript** (Canvas API) — framework veya build adımı gerektirmez.

```
├── ekran.html              # Sayfa yapısı, script importları
├── tasarim.css             # Tema ve layout
├── script.js                # Canvas etkileşimi, çizim, mod yönetimi
├── utils/
│   ├── graph.js             # Node / Edge / Graph veri yapıları
│   ├── priorityQueue.js      # Dijkstra & Prim için öncelik kuyruğu
│   └── unionFind.js          # Kruskal için Union-Find (disjoint set)
└── algorithms/
    ├── dijkstra.js
    ├── belmanFord.js
    ├── prim.js
    └── kruskal.js
```

> ⚠️ **Önemli — Klasör Yapısı:** `ekran.html`, script dosyalarını `utils/` ve `algorithms/` alt klasörlerinden yüklüyor:
> ```html
> <script src="utils/graph.js"></script>
> <script src="utils/priorityQueue.js"></script>
> <script src="utils/unionFind.js"></script>
> <script src="algorithms/dijkstra.js"></script>
> <script src="algorithms/belmanFord.js"></script>
> <script src="algorithms/prim.js"></script>
> <script src="algorithms/kruskal.js"></script>
> ```
> Repoyu bu yapıda düzenlediğinizden emin olun: `graph.js`, `priorityQueue.js`, `unionFind.js` → `utils/` klasörüne; `dijkstra.js`, `belmanFord.js`, `prim.js`, `kruskal.js` → `algorithms/` klasörüne. Aksi halde tarayıcı script'leri bulamaz ve sayfa çalışmaz.

## 🚀 Çalıştırma

```bash
git clone https://github.com/kullanici-adi/graph-algorithm-visualizer.git
cd graph-algorithm-visualizer
open ekran.html   # veya tarayıcıya sürükleyin
```

Kurulum, derleme veya bağımlılık gerekmez.

## 🎮 Kullanım

1. **Node Ekle** moduna geçip canvas üzerine tıklayarak düğümler oluşturun
2. **Edge Ekle** moduna geçip iki düğüme sırayla tıklayın, açılan pencereye ağırlığı girin
3. **Başlangıç Node** moduyla algoritmanın başlayacağı düğümü seçin (Kruskal hariç tüm algoritmalar için zorunlu)
4. Sol üstteki açılır menüden algoritmayı seçin
5. **Başlat** butonuna basıp animasyonu izleyin
6. **Reset** ile grafı sıfırlayıp baştan başlayın

## 🧠 Kullanılan Veri Yapıları

- **Priority Queue** — basit dizi tabanlı, her `enqueue` sonrası sıralanan bir öncelik kuyruğu (Dijkstra ve Prim için)
- **Union-Find (Disjoint Set)** — path compression ve union by rank ile (Kruskal için cycle tespiti)

## 📌 Notlar

- Bu proje bir ders ödevi / algoritma görselleştirme çalışması kapsamında geliştirilmiştir
- Priority Queue implementasyonu eğitim amaçlı basit tutulmuştur (O(n log n) sıralama tabanlı); büyük graflar için heap tabanlı bir yapı daha performanslı olur

---

**Geliştirici:** Cennet Cansu Değer
