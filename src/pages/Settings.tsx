import { useTranslation } from 'react-i18next';
import { Languages, Moon, Coins } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { useTheme } from '@/contexts/ThemeContext';
import { languages } from '@/i18n';
import { useCurrency } from '@/context/currencyContext';
import { currencies } from '@/config/currencies';

export default function Settings() {
  const { t, i18n } = useTranslation();
  const { dark, setDark } = useTheme();
  const { countryCode, changeCurrency } = useCurrency();
  const activeLanguage = languages.find((language) => i18n.language.startsWith(language.code))?.code ?? 'en';

  return (
    <div className="container max-w-3xl space-y-6 px-3 py-6 sm:px-6 sm:py-8">
      <header>
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">{t('settings.title')}</h1>
        <p className="mt-1 text-sm text-muted-foreground sm:text-base">{t('settings.subtitle')}</p>
      </header>

      <Card>
        <CardHeader className="flex flex-row items-start gap-3 space-y-0">
          <div className="mt-0.5 rounded-lg bg-accent p-2 text-accent-foreground"><Languages className="h-4 w-4" /></div>
          <div>
            <CardTitle className="text-base">{t('settings.language')}</CardTitle>
            <CardDescription className="mt-1">{t('settings.languageDescription')}</CardDescription>
          </div>
        </CardHeader>
        <CardContent>
          <Label htmlFor="settings-language" className="sr-only">{t('settings.language')}</Label>
          <Select value={activeLanguage} onValueChange={(language) => void i18n.changeLanguage(language)}>
            <SelectTrigger id="settings-language" className="w-full sm:max-w-sm">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="max-h-80">
              {languages.map((language) => (
                <SelectItem key={language.code} value={language.code}>{language.name}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-start gap-3 space-y-0">
          <div className="mt-0.5 rounded-lg bg-accent p-2 text-accent-foreground"><Coins className="h-4 w-4" /></div>
          <div>
            <CardTitle className="text-base">Currency</CardTitle>
            <CardDescription className="mt-1">Choose the currency used to display estate values.</CardDescription>
          </div>
        </CardHeader>
        <CardContent>
          <Label htmlFor="settings-currency" className="sr-only">Currency</Label>
          <Select value={countryCode} onValueChange={changeCurrency}>
            <SelectTrigger id="settings-currency" className="w-full sm:max-w-sm"><SelectValue /></SelectTrigger>
            <SelectContent className="max-h-80">
              {Object.entries(currencies).map(([country, currency]) => (
                <SelectItem key={country} value={country}>{currency.name} ({currency.code} · {currency.symbol})</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-start gap-3 space-y-0">
          <div className="mt-0.5 rounded-lg bg-accent p-2 text-accent-foreground"><Moon className="h-4 w-4" /></div>
          <div>
            <CardTitle className="text-base">{t('settings.appearance')}</CardTitle>
            <CardDescription className="mt-1">{t('settings.appearanceDescription')}</CardDescription>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between gap-4 rounded-lg border p-4">
            <div className="space-y-1">
              <Label htmlFor="settings-dark-mode" className="cursor-pointer">{t('settings.darkMode')}</Label>
              <p className="text-sm text-muted-foreground">{t('settings.darkModeDescription')}</p>
            </div>
            <Switch id="settings-dark-mode" checked={dark} onCheckedChange={setDark} />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
