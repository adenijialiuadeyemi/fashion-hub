import Link from "next/link";
import { FiUser, FiMapPin, FiPackage, FiLogOut } from "react-icons/fi";
import { FaUser } from "react-icons/fa";
import FrontendLayout from "@/components/layouts/FrontendLayout";
import BreadCrumb from "@/components/ui/BreadCrumb";
import Button from "@/components/ui/Button";
import { getProfile } from "@/server-actions/user/getProfile";
import { logout } from "@/server-actions/Auth/logout";

export const dynamic = "force-dynamic"

export default async function AccountPage() {
  const userProfile = await getProfile();

  const address = userProfile?.addresses[0];

  return (
    <FrontendLayout>
      <section className="mx-auto max-w-5xl py-12">
        <div>
          <BreadCrumb
            items={[
              { label: "Home", href: "/" },
              { label: "Account" },
            ]}
          />
          <p className="mt-2 text-muted-foreground">
            Manage your profile, orders and account.
          </p>
        </div>

        <div className="mt-10 space-y-6">
          {/* profile */}
          <div className="rounded-2xl border border-border p-6">
            <div className="mb-6 flex items-center gap-3">
              <FiUser className="text-primary" size={22} />
              <h2 className="text-xl font-semibold">Profile Information</h2>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <div>
                <p className="text-sm text-muted-foreground">Full Name</p>
                <p className="font-medium">{userProfile?.name}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Email</p>
                <p className="font-medium">{userProfile?.email}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Phone</p>
                <p className="font-medium">{userProfile?.phone}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Member Since</p>
                <p className="font-medium">
                  {userProfile?.createdAt.toLocaleDateString("en-US", {
                    month: "long",
                    year: "numeric",
                  })}
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
              <Link href="/account/edit">
                <Button leftIcon={<FaUser />}>Edit Profile</Button>
              </Link>
              <Link href="/account/orders">
                <Button variant="outline" leftIcon={<FiPackage />}>
                  My Orders
                </Button>
              </Link>
            </div>

            <div className="mt-4 flex justify-center">
              <Button onClick={logout} variant="outline" leftIcon={<FiLogOut />}>
                Logout
              </Button>
            </div>
          </div>

          {/* address */}
          <div className="rounded-2xl border border-border p-6">
            <div className="mb-6 flex items-center gap-3">
              <FiMapPin className="text-primary" size={22} />
              <h2 className="text-xl font-semibold">Shipping Address</h2>
            </div>

            {address ? (
              <div className="space-y-1">
                <p>
                  {address.firstName} {address.lastName}
                </p>
                <p>{address.street}</p>
                <p>
                  {address.city}, {address.state}
                </p>
                <p>{address.country}</p>
                {address.postalCode && <p>{address.postalCode}</p>}
                <p>{address.phone}</p>
              </div>
            ) : (
              <p className="text-muted-foreground">
                No address saved yet.
              </p>
            )}
          </div>
        </div>
      </section>
    </FrontendLayout>
  );
}