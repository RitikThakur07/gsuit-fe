import React, { useState } from 'react';
import { CreditCard, DollarSign, Users, Calendar, AlertTriangle, CheckCircle, Download } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Progress } from '../components/ui/progress';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../components/ui/table';

interface BillingStats {
  currentPlan: string;
  monthlyRevenue: number;
  activeSubscriptions: number;
  totalUsers: number;
  nextBillingDate: string;
  paymentStatus: 'current' | 'overdue' | 'failed';
}

interface Subscription {
  id: string;
  customerName: string;
  plan: string;
  users: number;
  monthlyPrice: number;
  status: 'active' | 'suspended' | 'cancelled' | 'trial';
  nextBilling: string;
  paymentMethod: string;
}

interface Invoice {
  id: string;
  customer: string;
  amount: number;
  date: string;
  status: 'paid' | 'pending' | 'overdue' | 'failed';
  downloadUrl?: string;
}

interface PricingPlan {
  name: string;
  price: number;
  features: string[];
  userLimit: number;
  storageLimit: string;
  popular?: boolean;
}

const mockBillingStats: BillingStats = {
  currentPlan: 'Enterprise',
  monthlyRevenue: 24750,
  activeSubscriptions: 45,
  totalUsers: 890,
  nextBillingDate: '2024-12-01T00:00:00Z',
  paymentStatus: 'current',
};

const mockSubscriptions: Subscription[] = [
  {
    id: '1',
    customerName: 'Acme Corporation',
    plan: 'Business',
    users: 25,
    monthlyPrice: 375,
    status: 'active',
    nextBilling: '2024-12-01T00:00:00Z',
    paymentMethod: 'Credit Card',
  },
  {
    id: '2',
    customerName: 'TechStart Inc.',
    plan: 'Startup',
    users: 8,
    monthlyPrice: 80,
    status: 'trial',
    nextBilling: '2024-11-30T00:00:00Z',
    paymentMethod: 'Credit Card',
  },
  {
    id: '3',
    customerName: 'Global Enterprises',
    plan: 'Enterprise',
    users: 150,
    monthlyPrice: 3750,
    status: 'active',
    nextBilling: '2024-12-15T00:00:00Z',
    paymentMethod: 'Bank Transfer',
  },
];

const mockInvoices: Invoice[] = [
  {
    id: 'INV-2024-001',
    customer: 'Acme Corporation',
    amount: 375,
    date: '2024-11-01T00:00:00Z',
    status: 'paid',
  },
  {
    id: 'INV-2024-002',
    customer: 'Global Enterprises',
    amount: 3750,
    date: '2024-11-15T00:00:00Z',
    status: 'paid',
  },
  {
    id: 'INV-2024-003',
    customer: 'StartupXYZ',
    amount: 150,
    date: '2024-11-20T00:00:00Z',
    status: 'overdue',
  },
];

const pricingPlans: PricingPlan[] = [
  {
    name: 'Starter',
    price: 5,
    userLimit: 5,
    storageLimit: '100 GB',
    features: ['Email hosting', 'Basic file storage', 'Calendar', 'Support'],
  },
  {
    name: 'Business',
    price: 15,
    userLimit: 50,
    storageLimit: '1 TB',
    features: ['Everything in Starter', 'Video meetings', 'Advanced security', 'Priority support'],
    popular: true,
  },
  {
    name: 'Enterprise',
    price: 25,
    userLimit: 500,
    storageLimit: '5 TB',
    features: ['Everything in Business', 'SSO integration', 'Advanced admin controls', 'Dedicated support'],
  },
];

export function BillingSubscriptions() {
  const [stats] = useState(mockBillingStats);
  const [subscriptions] = useState(mockSubscriptions);
  const [invoices] = useState(mockInvoices);

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active':
        return <Badge variant="default">Active</Badge>;
      case 'trial':
        return <Badge variant="outline">Trial</Badge>;
      case 'suspended':
        return <Badge variant="destructive">Suspended</Badge>;
      case 'cancelled':
        return <Badge variant="outline">Cancelled</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const getInvoiceStatusBadge = (status: string) => {
    switch (status) {
      case 'paid':
        return <Badge variant="default">Paid</Badge>;
      case 'pending':
        return <Badge variant="outline">Pending</Badge>;
      case 'overdue':
        return <Badge variant="destructive">Overdue</Badge>;
      case 'failed':
        return <Badge variant="destructive">Failed</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const getPaymentStatusIcon = (status: string) => {
    switch (status) {
      case 'current':
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'overdue':
      case 'failed':
        return <AlertTriangle className="h-4 w-4 text-red-600" />;
      default:
        return <AlertTriangle className="h-4 w-4 text-yellow-600" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Billing & Subscriptions</h1>
          <p className="mt-1 text-sm text-gray-500">
            Manage subscriptions, billing, and revenue tracking
          </p>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Export Data
          </Button>
          <Button>
            Update Billing
          </Button>
        </div>
      </div>

      {/* Billing Overview */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Monthly Revenue</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${stats.monthlyRevenue.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              +12% from last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Subscriptions</CardTitle>
            <CreditCard className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.activeSubscriptions}</div>
            <p className="text-xs text-muted-foreground">
              Paying customers
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Users</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalUsers}</div>
            <p className="text-xs text-muted-foreground">
              Across all subscriptions
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Payment Status</CardTitle>
            {getPaymentStatusIcon(stats.paymentStatus)}
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold capitalize">{stats.paymentStatus}</div>
            <p className="text-xs text-muted-foreground">
              Next billing: {new Date(stats.nextBillingDate).toLocaleDateString()}
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Pricing Plans */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Pricing Plans</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-3">
              {pricingPlans.map((plan, index) => (
                <div 
                  key={index} 
                  className={`p-4 rounded-lg border ${plan.popular ? 'border-blue-500 bg-blue-50' : 'border-gray-200'}`}
                >
                  {plan.popular && (
                    <Badge variant="default" className="mb-2">Most Popular</Badge>
                  )}
                  <div className="text-center mb-4">
                    <h3 className="font-semibold text-lg">{plan.name}</h3>
                    <div className="mt-2">
                      <span className="text-3xl font-bold">${plan.price}</span>
                      <span className="text-gray-500">/user/month</span>
                    </div>
                  </div>
                  <ul className="space-y-2 text-sm">
                    <li>Up to {plan.userLimit} users</li>
                    <li>{plan.storageLimit} storage</li>
                    {plan.features.map((feature, featureIndex) => (
                      <li key={featureIndex}>{feature}</li>
                    ))}
                  </ul>
                  <Button 
                    variant={plan.popular ? "default" : "outline"} 
                    className="w-full mt-4"
                    size="sm"
                  >
                    Select Plan
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Revenue Chart Placeholder */}
        <Card>
          <CardHeader>
            <CardTitle>Revenue Trend</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-48 bg-gray-50 rounded-lg flex items-center justify-center">
              <div className="text-center">
                <DollarSign className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                <p className="text-gray-500 text-sm">Revenue chart</p>
                <p className="text-gray-400 text-xs">Chart would go here</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Subscriptions Table */}
      <Card>
        <CardHeader>
          <CardTitle>Active Subscriptions</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Customer</TableHead>
                <TableHead>Plan</TableHead>
                <TableHead>Users</TableHead>
                <TableHead>Monthly Price</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Next Billing</TableHead>
                <TableHead>Payment Method</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {subscriptions.map((subscription) => (
                <TableRow key={subscription.id}>
                  <TableCell className="font-medium">{subscription.customerName}</TableCell>
                  <TableCell>{subscription.plan}</TableCell>
                  <TableCell>{subscription.users}</TableCell>
                  <TableCell>${subscription.monthlyPrice}</TableCell>
                  <TableCell>{getStatusBadge(subscription.status)}</TableCell>
                  <TableCell className="text-sm">
                    {new Date(subscription.nextBilling).toLocaleDateString()}
                  </TableCell>
                  <TableCell className="text-sm">{subscription.paymentMethod}</TableCell>
                  <TableCell className="text-right">
                    <Button variant="outline" size="sm">
                      Manage
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Recent Invoices */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Invoices</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Invoice ID</TableHead>
                <TableHead>Customer</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {invoices.map((invoice) => (
                <TableRow key={invoice.id}>
                  <TableCell className="font-mono text-sm">{invoice.id}</TableCell>
                  <TableCell>{invoice.customer}</TableCell>
                  <TableCell className="font-medium">${invoice.amount}</TableCell>
                  <TableCell className="text-sm">
                    {new Date(invoice.date).toLocaleDateString()}
                  </TableCell>
                  <TableCell>{getInvoiceStatusBadge(invoice.status)}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex space-x-2 justify-end">
                      <Button variant="outline" size="sm">
                        View
                      </Button>
                      <Button variant="outline" size="sm">
                        <Download className="h-3 w-3" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Payment Summary */}
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Payment Methods</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex items-center space-x-3">
                  <CreditCard className="h-5 w-5 text-gray-600" />
                  <div>
                    <p className="font-medium text-sm">Credit Cards</p>
                    <p className="text-xs text-gray-500">32 customers</p>
                  </div>
                </div>
                <Badge variant="outline">71%</Badge>
              </div>
              
              <div className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex items-center space-x-3">
                  <DollarSign className="h-5 w-5 text-gray-600" />
                  <div>
                    <p className="font-medium text-sm">Bank Transfer</p>
                    <p className="text-xs text-gray-500">10 customers</p>
                  </div>
                </div>
                <Badge variant="outline">22%</Badge>
              </div>

              <div className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex items-center space-x-3">
                  <Calendar className="h-5 w-5 text-gray-600" />
                  <div>
                    <p className="font-medium text-sm">Annual Prepaid</p>
                    <p className="text-xs text-gray-500">3 customers</p>
                  </div>
                </div>
                <Badge variant="outline">7%</Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Subscription Health</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span>Churn Rate</span>
                  <span>2.3%</span>
                </div>
                <Progress value={2.3} className="h-2" />
                <p className="text-xs text-gray-500 mt-1">Monthly churn rate</p>
              </div>

              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span>Growth Rate</span>
                  <span>15.7%</span>
                </div>
                <Progress value={15.7} className="h-2" />
                <p className="text-xs text-gray-500 mt-1">Monthly growth rate</p>
              </div>

              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span>Trial Conversion</span>
                  <span>34.2%</span>
                </div>
                <Progress value={34.2} className="h-2" />
                <p className="text-xs text-gray-500 mt-1">Trial to paid conversion</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}