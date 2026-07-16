export const actions = {
  apiCheck: async ({ request, locals, cookies }) => {
    const data = await request.formData();

    console.info('Data: ', data);

    const apiEndpoint = 'http://127.0.0.1:8000/api-health/'
    const params: RequestInit = {
      method: 'GET',
    }

    const res = await fetch(apiEndpoint, params)
    console.info('Res: ', await res.json())
  }
};
