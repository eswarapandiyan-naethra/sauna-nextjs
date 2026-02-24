// src/components/ui/HeaderServer.tsx
import {
  getCategoryBySlug,
  getChildcategoriesByParent,
  getSubcategoriesByChild,
} from "@/services/categoryService";
import HeaderClient from "./HeaderClient";

export default async function HeaderServer() {
  const heatersParent = await getCategoryBySlug("heaters");
  const heatersChildren = heatersParent
    ? await getChildcategoriesByParent(heatersParent.id)
    : [];

  const heatersMenuColumns = await Promise.all(
    heatersChildren.map(async (child: any) => {
      const subcategories = await getSubcategoriesByChild(child.id);
      return { child, subcategories };
    })
  );

  const saunaPartsParent = await getCategoryBySlug("sauna-parts");
  const saunaPartsChildren = saunaPartsParent
    ? await getChildcategoriesByParent(saunaPartsParent.id)
    : [];
  const saunaPartsMenuColumns = await Promise.all(
    saunaPartsChildren.map(async (child: any) => {
      const subcategories = await getSubcategoriesByChild(child.id);
      return { child, subcategories };
    })
  );

  const saunaParent = await getCategoryBySlug("saunas");
  const saunaChildren = saunaParent
    ? await getChildcategoriesByParent(saunaParent.id)
    : [];
  const saunaMenuColumns = await Promise.all(
    saunaChildren.map(async (child: any) => {
      const subcategories = await getSubcategoriesByChild(child.id);
      return { child, subcategories };
    })
  );

  const accessoriesParent = await getCategoryBySlug("accessories");
  const accessoriesChildren = accessoriesParent
    ? await getChildcategoriesByParent(accessoriesParent.id)
    : [];
  const accessoriesMenuColumns = await Promise.all(
    accessoriesChildren.map(async (child: any) => {
      const subcategories = await getSubcategoriesByChild(child.id);
      return { child, subcategories };
    })
  );

  const steamRoomParent = await getCategoryBySlug("steam-room");
  const steamRoomChildren = steamRoomParent
    ? await getChildcategoriesByParent(steamRoomParent.id)
    : [];
  const steamRoomMenuColumns = await Promise.all(
    steamRoomChildren.map(async (child: any) => {
      const subcategories = await getSubcategoriesByChild(child.id);
      return { child, subcategories };
    })
  );

  const hotTubsParent = await getCategoryBySlug("hot-tubs");
  const hotTubsChildren = hotTubsParent
    ? await getChildcategoriesByParent(hotTubsParent.id)
    : [];
  const hotTubsMenuColumns = await Promise.all(
    hotTubsChildren.map(async (child: any) => {
      const subcategories = await getSubcategoriesByChild(child.id);
      return { child, subcategories };
    })
  );

  // ✅ Pass all to client
  return (
    <HeaderClient
      saunaParent={saunaParent}
      saunaMenuColumns={JSON.parse(JSON.stringify(saunaMenuColumns))}
      heatersParent={heatersParent}
      heatersMenuColumns={JSON.parse(JSON.stringify(heatersMenuColumns))}
      saunaPartsParent={saunaPartsParent}
      saunaPartsMenuColumns={JSON.parse(JSON.stringify(saunaPartsMenuColumns))}
      steamRoomParent={steamRoomParent}
      steamRoomMenuColumns={JSON.parse(JSON.stringify(steamRoomMenuColumns))}
      hotTubsParent={hotTubsParent}
      hotTubsMenuColumns={JSON.parse(JSON.stringify(hotTubsMenuColumns))}
      accessoriesParent={accessoriesParent}
      accessoriesMenuColumns={JSON.parse(
        JSON.stringify(accessoriesMenuColumns)
      )}
    />
  );
}
