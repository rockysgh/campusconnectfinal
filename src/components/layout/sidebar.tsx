
import Link from "next/link"
import { Package2 } from "lucide-react"
import { Nav } from "./nav"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card"
import { Button } from "../ui/button"

export function AppSidebar() {
  return (
    <div className="hidden border-r bg-card text-card-foreground md:block">
      <div className="flex h-full max-h-screen flex-col gap-2">
        <div className="flex h-16 items-center border-b px-4 lg:h-[60px] lg:px-6">
          <Link href="/dashboard" className="flex items-center gap-2 font-headline font-semibold text-primary">
            <Package2 className="h-6 w-6" />
            <span>Campus Connect</span>
          </Link>
        </div>
        <div className="flex-1 overflow-auto py-2">
          <Nav />
        </div>
        <div className="mt-auto p-4">
            <Card>
                <CardHeader className="p-4">
                    <CardTitle>Upgrade to Pro</CardTitle>
                    <CardDescription>
                        Unlock all features and get unlimited access to our support team.
                    </CardDescription>
                </CardHeader>
                <CardContent className="p-4 pt-0">
                    <Button size="sm" className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">Upgrade</Button>
                </CardContent>
            </Card>
        </div>
      </div>
    </div>
  )
}
