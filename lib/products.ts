// Para publicar un producto: agrega image (PNG sin fondo), textos y amazonUrl.
export const products = [
  { tab: "Bag", name: "Tactical Cooler Backpack", word: "CARRY COLD", image: "/bag-tan.webp", amazonUrl: "",
    text: "A soft cooler you wear on your back, for camping, picnics, fishing and cycling.",
    colors: ["tan", "black", "camo", "gray"],
    // Agrega capacidad, medidas, peso y material cuando el proveedor los confirme
    specs: [["Cooling", "Soft thermal compartment"], ["Closure", "Top zipper"], ["Pockets", "2 front, 2 mesh side"], ["Carry", "Padded shoulder straps"], ["Front", "Webbing and laser-cut slots"], ["Fabric", "Water-repellent"]] },
  { tab: "Product 2", name: "Next piece of gear", word: "SOON", image: "", amazonUrl: "", text: "We are still testing it.", colors: [], specs: [] },
  { tab: "Product 3", name: "More on the way", word: "SOON", image: "", amazonUrl: "", text: "A new addition to the camp is coming.", colors: [], specs: [] },
];
