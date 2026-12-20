import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BookOpen, LogOut } from 'lucide-react';

export default function Manual() {
  const { signOut } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="container max-w-3xl space-y-6 px-3 py-6 sm:px-6 sm:py-8">
      <header className="flex items-center gap-3">
        <div className="rounded-lg bg-accent p-2 text-accent-foreground"><BookOpen className="h-5 w-5" /></div>
        <div><h1 className="text-2xl font-bold tracking-tight">User Manual</h1><p className="text-sm text-muted-foreground">A quick guide to managing an inheritance case.</p></div>
      </header>
      <Card><CardHeader><CardTitle>Getting started</CardTitle></CardHeader><CardContent className="space-y-4 text-sm text-muted-foreground">
        <p><Link className="text-primary underline" to="/case/new">Create a case</Link> with the deceased person’s name, date, and estate value.</p>
        <p>Open a case to add each eligible heir and their relationship, then record assets where needed.</p>
        <p>Choose <strong className="text-foreground">Calculate</strong> to view the distribution. You can export the results as a PDF or spreadsheet.</p>
        <p>Use Settings to select your language, display currency, and appearance.</p>
        <p>Open GadoBot from the floating button for help with inheritance terminology and calculations.</p>
      </CardContent></Card>
      <Button variant="outline" onClick={async () => { await signOut(); navigate('/auth'); }}><LogOut className="me-2 h-4 w-4" />Sign out</Button>
    </div>
  );
}
