# Third-party data

The administrative area data in `src/wilayah/data/` (provinces, regencies/cities
and districts) is generated from
[idn-area-data](https://github.com/fityannugroho/idn-area-data) by Fityan,
which is made available under the
[Open Database License (ODbL) v1.0](https://opendatacommons.org/licenses/odbl/1-0/).

Any rights in individual contents of the database are licensed under the
Database Contents License. The ODbL applies to this data only; the rest of
id-data-kit is licensed separately.

To regenerate the data after updating idn-area-data:

```sh
npm run build:wilayah
```
