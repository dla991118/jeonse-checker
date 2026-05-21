export async function GET() {
  return Response.json({
    items: [
      {
        name: "관악구 대학동 다가구",
        type: "단독/다가구",
        deposit: "18,000",
        monthlyRent: "0",
        area: "29.7",
        floor: "3",
        date: "2026.05",
        risk: "주의",
      },
    ],
  });
}