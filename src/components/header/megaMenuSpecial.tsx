import Link from "next/link";

export default function MegaMenuSpecial({ columns }: { columns: any[] }) {
  // console.log("MegaMenuSpecial columns:", columns);

  return (
    <div className="mega_menu sub_menu arrow_rot0 level-0">
      {columns.map((column) => {
        if (!column.child) return null;

        // console.log(
        //   "Column:",
        //   column.child.name,
        //   "Subcategories:",
        //   column.subcategories
        // );

        return (
          <div className="mega_menu_item text-gray-700" key={column.child.id}>
            <Link
              href={`/product-category/${column.child.slug}`}
              className="block text-lg font-semibold hover:text-emerald-700 mb-2"
            >
              {column.child.name}
            </Link>
            {column.subcategories && column.subcategories.length > 0 ? (
              <ul
                className="subcategories-list"
                style={{
                  display: "block !important",
                  listStyle: "none",
                  padding: 0,
                  margin: "8px 0 0 0",
                }}
              >
                {column.subcategories.map((sub: any) => {
                  return (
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
                  );
                })}
              </ul>
            ) : (
              <p className="text-xs text-gray-400 mt-2">No subcategories</p>
            )}
          </div>
        );
      })}
    </div>
  );
}
