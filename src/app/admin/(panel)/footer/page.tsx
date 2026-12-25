import { AdminForm } from "@/features/admin/components/admin-form";
import { AdminGate } from "@/features/admin/components/admin-gate";
import { FooterFields } from "@/features/admin/components/footer-fields";
import { PageTitle } from "@/features/admin/components/page-title";
import { getSavedFooter } from "@/features/admin/server/footer";
import { defaultFooter, type Footer } from "@/shared/config/footer";

async function FooterEditor() {
  const saved = await getSavedFooter();

  return (
    <div className="flex flex-col gap-6">
      <PageTitle title="Footer" text="It is at the bottom of every page of the website." />
      <AdminForm label="Footer" endpoint="/api/admin/footer" method="PUT" stayUnder="/admin/footer">
        {/* Starts anew once it is saved, with the texts as they were saved */}
        <FooterFields
          key={saved?.updatedAt.toISOString()}
          footer={(saved as Footer | null) ?? defaultFooter}
        />
      </AdminForm>
    </div>
  );
}

export default function Page() {
  return (
    <AdminGate>
      <FooterEditor />
    </AdminGate>
  );
}
