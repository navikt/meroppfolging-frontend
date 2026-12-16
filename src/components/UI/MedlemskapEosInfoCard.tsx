import { InformationSquareIcon } from "@navikt/aksel-icons";
import { BodyLong, InfoCard } from "@navikt/ds-react";
import type { ReactElement } from "react";
import { TrackedExternalLink } from "@/components/Link/TrackedExternalLink";

export const MedlemskapEosInfoCard = (): ReactElement => {
  return (
    <InfoCard data-color="info">
      <InfoCard.Header icon={<InformationSquareIcon aria-hidden />}>
        <InfoCard.Title as="h2">Opphold i et annet EØS-land</InfoCard.Title>
      </InfoCard.Header>
      <InfoCard.Content>
        <BodyLong>
          Hvis du er i et annet EØS-land, kan tidspunktet du søker om støtte på,
          påvirke medlemskapet ditt i folketrygden. Les mer på{" "}
          <TrackedExternalLink href="https://www.nav.no/medlemskap">
            nav.no/medlemskap
          </TrackedExternalLink>
          , eller kontakt Nav hvis du er usikker på hva som gjelder for deg.
        </BodyLong>
      </InfoCard.Content>
    </InfoCard>
  );
};
