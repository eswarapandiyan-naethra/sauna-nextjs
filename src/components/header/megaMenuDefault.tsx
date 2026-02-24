import Link from "next/link";

export default function MegaMenuDefault({ columns }: { columns: any[] }) {
  return (
    <div className="mega_menu sub_menu arrow_rot0 level-0">
      {columns.map((column) => {
        // console.log("Default menu", column.child);
        if (!column.child) return null;
        return (
          <div key={column.child.id} className="mega_menu_item text-gray-700">
            <Link
              href={`/product-category/${column.child.slug}`}
              className="block text-lg font-semibold hover:text-emerald-700 mb-2"
            >
              {column.child.name}
            </Link>
            {column.subcategories?.length > 0 && (
              <ul
                className="subcategories-list"
                style={{
                  display: "block !important",
                  listStyle: "none",
                  padding: 0,
                  margin: "8px 0 0 0",
                }}
              >
                {column.subcategories.map((sub: any) => (
                  <li
                    key={sub.id}
                    style={{
                      display: "block !important",
                      marginBottom: "4px",
                    }}
                  >
                    <Link
                      href={`/product-category/${sub.slug}`}
                      className="text-sm text-gray-600 hover:text-emerald-700"
                      style={{ display: "block", padding: "4px 0" }}
                    >
                      {sub.name}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        );
      })}
    </div>
  );
}
