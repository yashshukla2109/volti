import { Sidebar } from "@/components/Sidebar";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { User, Mail, Phone, MapPin } from "lucide-react";

const Account = () => {
  return (
    <div className="min-h-screen gradient-cosmic">
      <div className="mr-64 p-8">
        <div className="max-w-4xl mx-auto">
          <header className="mb-8 animate-fade-in">
            <h1 className="text-4xl font-bold mb-2">Account Settings</h1>
            <p className="text-muted-foreground">Manage your profile and preferences</p>
          </header>

          <div className="space-y-6">
            <Card className="p-6 bg-card/50 backdrop-blur-sm border-border card-shadow animate-slide-up">
              <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                <User className="h-5 w-5 text-primary" />
                Personal Information
              </h3>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="firstName">First Name</Label>
                  <Input id="firstName" defaultValue="John" className="mt-2" />
                </div>
                <div>
                  <Label htmlFor="lastName">Last Name</Label>
                  <Input id="lastName" defaultValue="Doe" className="mt-2" />
                </div>
                <div>
                  <Label htmlFor="email" className="flex items-center gap-2">
                    <Mail className="h-4 w-4" />
                    Email
                  </Label>
                  <Input id="email" type="email" defaultValue="john.doe@example.com" className="mt-2" />
                </div>
                <div>
                  <Label htmlFor="phone" className="flex items-center gap-2">
                    <Phone className="h-4 w-4" />
                    Phone
                  </Label>
                  <Input id="phone" defaultValue="+1 234 567 8900" className="mt-2" />
                </div>
                <div className="md:col-span-2">
                  <Label htmlFor="address" className="flex items-center gap-2">
                    <MapPin className="h-4 w-4" />
                    Address
                  </Label>
                  <Input id="address" defaultValue="123 Solar Street, Green City" className="mt-2" />
                </div>
              </div>
              <Button className="mt-6">Save Changes</Button>
            </Card>

            <Card className="p-6 bg-card/50 backdrop-blur-sm border-border card-shadow animate-slide-up" style={{ animationDelay: "0.1s" }}>
              <h3 className="text-xl font-bold mb-6">Solar Panel Information</h3>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="capacity">Total Capacity (kW)</Label>
                  <Input id="capacity" type="number" defaultValue="10.5" className="mt-2" />
                </div>
                <div>
                  <Label htmlFor="efficiency">Efficiency (%)</Label>
                  <Input id="efficiency" type="number" defaultValue="92" className="mt-2" />
                </div>
                <div>
                  <Label htmlFor="installDate">Installation Date</Label>
                  <Input id="installDate" type="date" defaultValue="2023-06-15" className="mt-2" />
                </div>
                <div>
                  <Label htmlFor="manufacturer">Manufacturer</Label>
                  <Input id="manufacturer" defaultValue="SolarTech Pro" className="mt-2" />
                </div>
              </div>
              <Button className="mt-6">Update Panel Info</Button>
            </Card>

            <Card className="p-6 bg-card/50 backdrop-blur-sm border-border card-shadow animate-slide-up" style={{ animationDelay: "0.2s" }}>
              <h3 className="text-xl font-bold mb-6">Security</h3>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="currentPassword">Current Password</Label>
                  <Input id="currentPassword" type="password" placeholder="••••••••" className="mt-2" />
                </div>
                <div>
                  <Label htmlFor="newPassword">New Password</Label>
                  <Input id="newPassword" type="password" placeholder="••••••••" className="mt-2" />
                </div>
                <div>
                  <Label htmlFor="confirmPassword">Confirm New Password</Label>
                  <Input id="confirmPassword" type="password" placeholder="••••••••" className="mt-2" />
                </div>
              </div>
              <Button className="mt-6">Change Password</Button>
            </Card>
          </div>
        </div>
      </div>
      <Sidebar />
    </div>
  );
};

export default Account;
