let AffData =
{
  "Airports": [
    {
      "ID": "DRP",
      "Nam": "Bicol International Airport",
      "Ar": "Legazpi",
      "Cn": "Philippines",
      "CnCd": "PH",
      "Lat": 0,
      "Lon": 0
    },
    {
    "ID": "AAA",
    "Nam": "Anaa",
    "Ar": "Anaa",
    "Cn": "French Polynesia",
    "CnCd": "PF",
    "Lat": 0,
    "Lon": 0
  },
  {
    "ID": "AAB",
    "Nam": "Arrabury",
    "Ar": "Arrabury",
    "Cn": "Australia",
    "CnCd": "AU",
    "Lat": 0,
    "Lon": 0
  },
    {
      "ID": "PKX",
      "Nam": "Beijing Daxing",
      "Ar": "Beijing",
      "Cn": "China",
      "CnCd": "CN",
      "Lat": 0,
      "Lon": 0
    },
    {
      "ID": "NQZ",
      "Nam": "Nursultan Nazarbayev",
      "Ar": "Akmola",
      "Cn": "Kazakhstan",
      "CnCd": "KZ",
      "Lat": 0,
      "Lon": 0
    },
    {
      "ID": "UBN",
      "Nam": "Chinggis Khaan",
      "Ar": "Ulaanbaatar",
      "Cn": "Mongolia",
      "CnCd": "MN",
      "Lat": 0,
      "Lon": 0
    }
  ]
}

export async function GET(){
    return Response.json(AffData);
}