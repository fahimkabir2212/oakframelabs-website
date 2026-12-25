/** A titled list in the details of a role, such as its duties. */
export function RoleList({ title, items }: { title: string; items: string[] }) {
  if (items.length === 0) return null;

  return (
    <div>
      <h2 className="mb-4 text-title">{title}</h2>
      <ul className="border-b border-line">
        {items.map((item) => (
          <li key={item} className="border-t border-line py-3.5">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
