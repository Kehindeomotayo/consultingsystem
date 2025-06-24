// app/api/lab-tests/update/route.js
import { cookies } from 'next/headers';

export const PUT = async (req) => {
  try {
    const cookieHeader = req.headers.get('cookie') || '';
    const formData = await req.formData();

    const testId = formData.get('testId');
    if (!testId) {
      return new Response(JSON.stringify({ error: 'Missing testId' }), { status: 400 });
    }

    const backendUrl = `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/lab-tests/update/${testId}`;

    const response = await fetch(backendUrl, {
      method: 'PUT',
      headers: {
        cookie: cookieHeader,
      },
      body: formData,
    });

    if (!response.ok) {
      const err = await response.json();
      return new Response(JSON.stringify({ error: err.message || 'Failed to update test' }), {
        status: response.status,
      });
    }

    const result = await response.json();
    return new Response(JSON.stringify(result), { status: 200 });
  } catch (error) {
    console.error('Error submitting lab test:', error);
    return new Response(JSON.stringify({ error: 'Internal server error' }), { status: 500 });
  }
};
