import React, { useState } from 'react';
import { Linking, View } from 'react-native';

import type { OrderInvoice } from '../../api/types';
import { AppText, Button } from '../../components';
import { useLanguage } from '../../i18n';

/**
 * Opens the order's tax invoice, and the credit note for each refund.
 *
 * The invoice is a page made by the invoicing system, QR code included. This app
 * never draws one itself. With nothing to open, nothing is shown.
 */
export function InvoiceLinks({ invoice }: { invoice: OrderInvoice | null }): React.JSX.Element | null {
  const { t } = useLanguage();
  const [failed, setFailed] = useState(false);

  const documents = invoice
    ? [invoice, ...invoice.creditNotes].filter((d) => d.invoiceUrl?.startsWith('https://'))
    : [];
  if (documents.length === 0) return null;

  const open = (url: string): void => {
    setFailed(false);
    Linking.openURL(url).catch(() => setFailed(true));
  };

  return (
    <View style={{ gap: 8 }}>
      {documents.map((d) => (
        <Button
          key={d.serialNumber}
          label={t(d.kind === 'CREDIT_NOTE' ? 'invoice.viewCreditNote' : 'invoice.view')}
          variant="secondary"
          onPress={() => open(d.invoiceUrl!)}
        />
      ))}
      {failed ? (
        <AppText variant="caption" color="danger" center>
          {t('invoice.openFailed')}
        </AppText>
      ) : null}
    </View>
  );
}
