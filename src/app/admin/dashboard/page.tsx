
"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Search, Mic, Eye, EyeOff } from "lucide-react";
import { useEffect, useState } from "react";
import { useToast } from "@/hooks/use-toast";

interface User {
  id: string;
  name: string;
  email: string;
  country?: string;
  mobile: string;
  password?: string;
  investWallet?: string;
  monthlyIncome?: string;
  totalIncome?: string;
  subscription?: string;
  investWalletPremium?: string;
  oneYearIncome?: string;
  bonusSubscription?: string;
  referralId?: string;
  referralEarnings?: string;
  containerWallet?: string;
  monthlyRent?: string;
  avatarUrl?: string;
}

const initialUsers: User[] = [
  { id: "SIP47483847", name: "John Doe", email: "john.doe@example.com", country: "USA", mobile: "+1234567890", password: "Password123!", referralId: "REF-ABC1" },
  { id: "SIP83746592", name: "Jane Smith", email: "jane.smith@example.com", country: "Canada", mobile: "+1987654321", password: "Password456!", referralId: "REF-ABC2" },
  { id: "SIP92837465", name: "Sam Wilson", email: "sam.wilson@example.com", country: "UK", mobile: "+44123456789", password: "Password789!", referralId: "REF-ABC3" },
];

const getAvatarStorageKey = (userId: string) => `avatar-for-user-${userId}`;

function UserCard({ user, onUpdateUser }: { user: User; onUpdateUser: (updatedUser: User) => void; }) {
  const [localUser, setLocalUser] = useState(user);
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  const { toast } = useToast();

  const handleDataChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setLocalUser(prev => ({ ...prev, [name]: value }));
  }

  const handleSaveChanges = (section: 'expense' | 'bonus' | 'referral' | 'gift') => {
    onUpdateUser(localUser);
    toast({ title: "Success", description: `Data for ${user.name} has been updated.` });
  }

  useEffect(() => {
    setLocalUser(user);
  }, [user]);

  return (
    <Card className="rounded-2xl shadow-md">
      <CardContent className="p-6">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted-foreground mb-6">
          <div className="flex items-center gap-3">
            <Avatar className="h-12 w-12">
              <AvatarImage src={user.avatarUrl} alt={user.name} />
              <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <span className="font-semibold text-foreground">user: {user.name}</span>
          </div>
          <span>User ID: {user.id}</span>
          <span className="break-all">Email address: {user.email}</span>
          <span>mobile number: {user.mobile}</span>
          <div className="flex items-center gap-2">
            <span>password: {isPasswordVisible ? user.password : "••••••••"}</span>
            <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => setIsPasswordVisible(prev => !prev)}>
                {isPasswordVisible ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </Button>
          </div>
          <span>country: {user.country || "N/A"}</span>
        </div>

        <div className="space-y-6">
          <div>
            <h3 className="mb-2 text-center text-sm font-semibold uppercase tracking-wider text-muted-foreground">Expense This Month</h3>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-5 items-end">
              <div className="space-y-1">
                <label className="text-xs text-muted-foreground">INVEST WALLET</label>
                <Input name="investWallet" value={localUser.investWallet || ''} onChange={handleDataChange} className="h-12 rounded-xl" placeholder="$0.00" />
              </div>
              <div className="space-y-1">
                <label className="text-xs text-muted-foreground">MONTHLY INCOME</label>
                <Input name="monthlyIncome" value={localUser.monthlyIncome || ''} onChange={handleDataChange} className="h-12 rounded-xl" placeholder="$0.00" />
              </div>
              <div className="space-y-1">
                <label className="text-xs text-muted-foreground">TOTAL INCOME</label>
                <Input name="totalIncome" value={localUser.totalIncome || ''} onChange={handleDataChange} className="h-12 rounded-xl" placeholder="$0.00"/>
              </div>
              <div className="space-y-1">
                <label className="text-xs text-muted-foreground">SUBSCRIPTION</label>
                <Input name="subscription" value={localUser.subscription || ''} onChange={handleDataChange} className="h-12 rounded-xl" placeholder="$0.00"/>
              </div>
              <Button onClick={() => handleSaveChanges('expense')} className="h-12 w-full rounded-xl bg-gradient-to-r from-orange-500 to-red-500 text-white font-bold">Add</Button>
            </div>
          </div>
          
          <div className="border-t pt-6">
            <h3 className="mb-2 text-center text-sm font-semibold uppercase tracking-wider text-muted-foreground">Bonus Plan</h3>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-4 items-end">
              <div className="space-y-1">
                <label className="text-xs text-muted-foreground">Premium Wallet</label>
                <Input name="investWalletPremium" value={localUser.investWalletPremium || ''} onChange={handleDataChange} className="h-12 rounded-xl" placeholder="$0.00"/>
              </div>
              <div className="space-y-1">
                <label className="text-xs text-muted-foreground">YEARLY INCOME</label>
                <Input name="oneYearIncome" value={localUser.oneYearIncome || ''} onChange={handleDataChange} className="h-12 rounded-xl" placeholder="$0.00" />
              </div>
              <div className="space-y-1">
                <label className="text-xs text-muted-foreground">SUBSCRIPTION</label>
                <Input name="bonusSubscription" value={localUser.bonusSubscription || ''} onChange={handleDataChange} className="h-12 rounded-xl" placeholder="$0.00"/>
              </div>
              <Button onClick={() => handleSaveChanges('bonus')} className="h-12 w-full rounded-xl bg-gradient-to-r from-orange-500 to-red-500 text-white font-bold">Add</Button>
            </div>
          </div>

          <div className="border-t pt-6">
            <h3 className="mb-2 text-center text-sm font-semibold uppercase tracking-wider text-muted-foreground">Referral</h3>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 items-end">
              <div className="space-y-1">
                <label className="text-xs text-muted-foreground">Referral ID</label>
                <Input name="referralId" value={localUser.referralId || ''} onChange={handleDataChange} className="h-12 rounded-xl" placeholder="N/A" disabled/>
              </div>
              <div className="space-y-1">
                <label className="text-xs text-muted-foreground">Referral Earnings</label>
                <Input name="referralEarnings" value={localUser.referralEarnings || ''} onChange={handleDataChange} className="h-12 rounded-xl" placeholder="$0.00" />
              </div>
              <Button onClick={() => handleSaveChanges('referral')} className="h-12 w-full rounded-xl bg-gradient-to-r from-orange-500 to-red-500 text-white font-bold">Add</Button>
            </div>
          </div>

          <div className="border-t pt-6">
            <h3 className="mb-2 text-center text-sm font-semibold uppercase tracking-wider text-muted-foreground">Gift Crate</h3>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 items-end">
                <div className="space-y-1">
                  <label className="text-xs text-muted-foreground">Container Wallet</label>
                  <Input name="containerWallet" value={localUser.containerWallet || ''} onChange={handleDataChange} className="h-12 rounded-xl" placeholder="0C" disabled/>
                </div>
                <div className="space-y-1">
                  <label className="text-xs text-muted-foreground">Monthly Rent</label>
                  <Input name="monthlyRent" value={localUser.monthlyRent || ''} onChange={handleDataChange} className="h-12 rounded-xl" placeholder="$0.00" />
                </div>
                <Button onClick={() => handleSaveChanges('gift')} className="h-12 w-full rounded-xl bg-gradient-to-r from-orange-500 to-red-500 text-white font-bold">Add</Button>
            </div>
          </div>

        </div>
      </CardContent>
    </Card>
  );
}

const calculateContainerWallet = (user: User): User => {
    const investAmount = parseFloat((user.investWallet || '0').replace(/[^0-9.]/g,""));
    
    if (investAmount > 0) {
        const containerAmount = Math.floor(investAmount * 0.10);
        user.containerWallet = `${containerAmount}C`;
    } else {
        user.containerWallet = '0C';
    }
    return user;
};


export default function AdminDashboardPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [filteredUsers, setFilteredUsers] = useState<User[]>([]);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const storedUsers = localStorage.getItem('next-trade-users');
    let usersData: User[] = [];
    if (storedUsers) {
      usersData = JSON.parse(storedUsers);
    } else {
      usersData = initialUsers;
    }
    
    const usersWithAvatars = usersData.map(user => {
        const avatarUrl = localStorage.getItem(getAvatarStorageKey(user.id));
        return { ...user, avatarUrl: avatarUrl || undefined };
    });

    const usersWithContainerWallet = usersWithAvatars.map(calculateContainerWallet);
    
    setUsers(usersWithContainerWallet);
    setFilteredUsers(usersWithContainerWallet);
    if (!storedUsers) {
        localStorage.setItem('next-trade-users', JSON.stringify(usersWithContainerWallet.map(({avatarUrl, ...user}) => user)));
    }
  }, []);

  useEffect(() => {
    const lowercasedQuery = searchQuery.toLowerCase();
    const filtered = users.filter(user =>
        user.name.toLowerCase().includes(lowercasedQuery) ||
        user.id.toLowerCase().includes(lowercasedQuery)
    );
    setFilteredUsers(filtered);
  }, [searchQuery, users]);

  const handleUpdateUser = (updatedUser: User) => {
    const userWithUpdates = { ...updatedUser };

    const currencyFields: (keyof User)[] = [
        'investWallet', 
        'monthlyIncome', 
        'totalIncome', 
        'subscription', 
        'investWalletPremium', 
        'oneYearIncome', 
        'bonusSubscription', 
        'referralEarnings',
        'monthlyRent'
    ];

    currencyFields.forEach(field => {
        const value = userWithUpdates[field];
        if (typeof value === 'string' && value) {
            const numericValue = parseFloat(value.replace(/[^0-9.]/g, ''));
            if (!isNaN(numericValue)) {
                (userWithUpdates as any)[field] = `$${numericValue.toFixed(2)}`;
            } else {
                 (userWithUpdates as any)[field] = '$0.00';
            }
        }
    });

    const userWithCalculatedWallet = calculateContainerWallet(userWithUpdates);
    
    setUsers(currentUsers => {
        const updatedUsers = currentUsers.map(u => u.id === userWithCalculatedWallet.id ? userWithCalculatedWallet : u);
        localStorage.setItem('next-trade-users', JSON.stringify(updatedUsers.map(({avatarUrl, ...user}) => user)));
        
        const loggedInUserStr = localStorage.getItem('next-trade-logged-in-user');
        if (loggedInUserStr) {
            const loggedInUser = JSON.parse(loggedInUserStr);
            if (loggedInUser.id === userWithCalculatedWallet.id) {
                localStorage.setItem('next-trade-logged-in-user', JSON.stringify(userWithCalculatedWallet));
            }
        }
        
        return updatedUsers;
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row items-center justify-between gap-4">
        <h1 className="text-2xl font-semibold">User Dashboard</h1>
        <div className="relative w-full max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input 
            placeholder="Search by name or user ID..." 
            className="h-12 rounded-full bg-muted pl-10 pr-10" 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <Mic className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
        </div>
      </div>
      <div className="space-y-6">
        {filteredUsers.length > 0 ? (
          filteredUsers.map((user) => (
            <UserCard key={user.id} user={user} onUpdateUser={handleUpdateUser} />
          ))
        ) : (
          <Card>
            <CardContent className="p-6 text-center text-muted-foreground">
                {searchQuery ? `No users found for "${searchQuery}".` : "No users to display."}
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}

    