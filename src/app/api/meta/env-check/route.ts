import { NextResponse } from "next/server";

function maskValue(value: string | undefined): { set: boolean; preview: string } {
  if (!value) {
    return { set: false, preview: "NOT SET" };
  }
  if (value.length <= 8) {
    return { set: true, preview: value[0] + "***" + value[value.length - 1] };
  }
  return {
    set: true,
    preview: value.slice(0, 4) + "****" + value.slice(-4),
  };
}

export async function GET() {
  const vars = {
    META_ACCESS_TOKEN: maskValue(process.env.META_ACCESS_TOKEN),
    META_AD_ACCOUNT_ID: maskValue(process.env.META_AD_ACCOUNT_ID),
    META_APP_ID: maskValue(process.env.META_APP_ID),
    META_APP_SECRET: maskValue(process.env.META_APP_SECRET),
  };

  return NextResponse.json(vars);
}
