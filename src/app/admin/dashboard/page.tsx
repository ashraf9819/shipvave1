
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
}

const initialUsers: User[] = [
  { id: "SIP47483847", name: "John Doe", email: "john.doe@example.com", country: "USA", mobile: "+1234567890", password: "Password123!", referralId: "REF-ABC1" },
  { id: "SIP83746592", name: "Jane Smith", email: "jane.smith@example.com", country: "Canada", mobile: "+1987654321", password: "Password456!", referralId: "REF-ABC2" },
  { id: "SIP92837465", name: "Sam Wilson", email: "sam.wilson@example.com", country: "UK", mobile: "+44123456789", password: "Password789!", referralId: "REF-ABC3" },
];

function UserCard({ user, onUpdateUser }: { user: User; onUpdateUser: (updatedUser: User) => void; }) {
  const [expenseData, setExpenseData] = useState({
    investWallet: user.investWallet || '',
    monthlyIncome: user.monthlyIncome || '',
    totalIncome: user.totalIncome || '',
    subscription: user.subscription || '',
  });

  const [bonusData, setBonusData] = useState({
    investWalletPremium: user.investWalletPremium || '',
    oneYearIncome: user.oneYearIncome || '',
    subscription: user.bonusSubscription || '',
  });

  const [referralData, setReferralData] = useState({
    referralId: user.referralId || '',
    referralEarnings: user.referralEarnings || '',
  });
  
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  const { toast } = useToast();

  const handleExpenseChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setExpenseData(prev => ({ ...prev, [name]: value }));
  }

  const handleBonusChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setBonusData(prev => ({ ...prev, [name]: value }));
  }

  const handleReferralChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setReferralData(prev => ({ ...prev, [name]: value }));
  }

  const handleAddExpense = () => {
    const updatedUser: User = { 
        ...user, 
        investWallet: expenseData.investWallet || user.investWallet,
        monthlyIncome: expenseData.monthlyIncome || user.monthlyIncome,
        totalIncome: expenseData.totalIncome || user.totalIncome,
        subscription: expenseData.subscription || user.subscription
    };
    onUpdateUser(updatedUser);
    toast({ title: "Success", description: `Expense data for ${user.name} updated.` });
  }

  const handleAddBonus = () => {
    const updatedUser: User = { 
        ...user, 
        investWalletPremium: bonusData.investWalletPremium || user.investWalletPremium,
        oneYearIncome: bonusData.oneYearIncome || user.oneYearIncome,
        bonusSubscription: bonusData.subscription || user.bonusSubscription,
    };
    onUpdateUser(updatedUser);
     toast({ title: "Success", description: `Bonus plan for ${user.name} updated.` });
  }

  const handleAddReferral = () => {
    const updatedUser: User = {
      ...user,
      referralId: referralData.referralId || user.referralId,
      referralEarnings: referralData.referralEarnings || user.referralEarnings,
    };
    onUpdateUser(updatedUser);
    toast({ title: "Success", description: `Referral data for ${user.name} updated.` });
  }

  return (
    <Card className="rounded-2xl shadow-md">
      <CardContent className="p-6">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted-foreground mb-6">
          <div className="flex items-center gap-3">
            <Avatar className="h-12 w-12">
              <AvatarImage src={`https://placehold.co/100x100.png`} data-ai-hint="person" />
              <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <span className="font-semibold text-foreground">user: {user.name}</span>
          </div>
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
                <Input name="investWallet" value={expenseData.investWallet} onChange={handleExpenseChange} className="h-12 rounded-xl" placeholder={user.investWallet || "$0.00"} />
              </div>
              <div className="space-y-1">
                <label className="text-xs text-muted-foreground">MONTHLY INCOME</label>
                <Input name="monthlyIncome" value={expenseData.monthlyIncome} onChange={handleExpenseChange} className="h-12 rounded-xl" placeholder={user.monthlyIncome || "$0.00"} />
              </div>
              <div className="space-y-1">
                <label className="text-xs text-muted-foreground">TOTAL INCOME</label>
                <Input name="totalIncome" value={expenseData.totalIncome} onChange={handleExpenseChange} className="h-12 rounded-xl" placeholder={user.totalIncome || "$0.00"}/>
              </div>
              <div className="space-y-1">
                <label className="text-xs text-muted-foreground">SUBSCRIPTION</label>
                <Input name="subscription" value={expenseData.subscription} onChange={handleExpenseChange} className="h-12 rounded-xl" placeholder={user.subscription || "$0.00"}/>
              </div>
              <Button onClick={handleAddExpense} className="h-12 w-full rounded-xl bg-gradient-to-r from-orange-500 to-red-500 text-white font-bold">Add</Button>
            </div>
          </div>
          
          <div className="border-t pt-6">
            <h3 className="mb-2 text-center text-sm font-semibold uppercase tracking-wider text-muted-foreground">Bonus Plan</h3>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-4 items-end">
              <div className="space-y-1">
                <label className="text-xs text-muted-foreground">Invest Wallet Premium</label>
                <Input name="investWalletPremium" value={bonusData.investWalletPremium} onChange={handleBonusChange} className="h-12 rounded-xl" placeholder={user.investWalletPremium || "$0.00"}/>
              </div>
              <div className="space-y-1">
                <label className="text-xs text-muted-foreground">ONE YEAR INCOME</label>
                <Input name="oneYearIncome" value={bonusData.oneYearIncome} onChange={handleBonusChange} className="h-12 rounded-xl" placeholder={user.oneYearIncome || "$0.00"} />
              </div>
              <div className="space-y-1">
                <label className="text-xs text-muted-foreground">SUBSCRIPTION</label>
                <Input name="subscription" value={bonusData.subscription} onChange={handleBonusChange} className="h-12 rounded-xl" placeholder={user.bonusSubscription || "$0.00"}/>
              </div>
              <Button onClick={handleAddBonus} className="h-12 w-full rounded-xl bg-gradient-to-r from-orange-500 to-red-500 text-white font-bold">Add</Button>
            </div>
          </div>

          <div className="border-t pt-6">
            <h3 className="mb-2 text-center text-sm font-semibold uppercase tracking-wider text-muted-foreground">Referral</h3>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 items-end">
              <div className="space-y-1">
                <label className="text-xs text-muted-foreground">Referral ID</label>
                <Input name="referralId" value={referralData.referralId} onChange={handleReferralChange} className="h-12 rounded-xl" placeholder={user.referralId || "N/A"} disabled/>
              </div>
              <div className="space-y-1">
                <label className="text-xs text-muted-foreground">Referral Earnings</label>
                <Input name="referralEarnings" value={referralData.referralEarnings} onChange={handleReferralChange} className="h-12 rounded-xl" placeholder={user.referralEarnings || "$0.00"} />
              </div>
              <Button onClick={handleAddReferral} className="h-12 w-full rounded-xl bg-gradient-to-r from-orange-500 to-red-500 text-white font-bold">Add</Button>
            </div>
          </div>

        </div>
      </CardContent>
    </Card>
  );
}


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
      localStorage.setItem('next-trade-users', JSON.stringify(initialUsers));
    }
    setUsers(usersData);
    setFilteredUsers(usersData);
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
    setUsers(currentUsers => {
        const updatedUsers = currentUsers.map(u => u.id === updatedUser.id ? updatedUser : u);
        localStorage.setItem('next-trade-users', JSON.stringify(updatedUsers));
        
        const loggedInUserStr = localStorage.getItem('next-trade-logged-in-user');
        if (loggedInUserStr) {
            const loggedInUser = JSON.parse(loggedInUserStr);
            if (loggedInUser.id === updatedUser.id) {
                localStorage.setItem('next-trade-logged-in-user', JSON.stringify(updatedUser));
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
