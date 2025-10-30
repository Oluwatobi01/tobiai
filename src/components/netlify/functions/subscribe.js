import fetch from 'node-fetch';

export async function handler(event) {
  try {
    const {email} = JSON.parse(event.body);

    if(!email){
      return {
        statusCode:400,
        body:JSON.stringify({error:'Email is required'})
      };
    }

    const response = await fetch(`https://${process.env.MAILCHIMP_SERVER_PREFIX}.api.mailchimp.com/3.0/lists/${process.env.MAILCHIMP_AUDIENCE_ID}/members`, {
      method:'POST',
      headers:{
        'Authorization':`apikey ${process.env.MAILCHIMP_API_KEY}`,
        'Content-Type':'application/json'
      },
      body:JSON.stringify({
        email_address:email,
        status:'subscribed'
      })
    });

    const data = await response.json();

    if(response.status >= 400){
      return {
        statusCode:response.status,
        body:JSON.stringify({error:data.detail || 'Subscription failed'})
      };
    }

    return {
      statusCode:200,
      body:JSON.stringify({message:'Successfully subscribed!'})
    };
  } catch(err){
    return {
      statusCode:500,
      body:JSON.stringify({error:'Internal server error'})
    };
  }
}
