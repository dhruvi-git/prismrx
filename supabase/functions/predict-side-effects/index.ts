// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-expect-error
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { drugs } = await req.json();
      // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-expect-error
      const LOVABLE_API_KEY = Deno.env.get('LOVABLE_API_KEY');
    
    if (!LOVABLE_API_KEY) {
      throw new Error('LOVABLE_API_KEY is not configured');
    }

    if (!drugs || drugs.length === 0) {
      return new Response(
        JSON.stringify({ error: 'No drugs provided' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    console.log('Analyzing drug combination:', drugs);

    const systemPrompt = `You are a clinical pharmacology AI assistant specializing in drug interaction analysis and polypharmacy side effect prediction. 

Your role is to:
1. Analyze drug combinations for potential interactions
2. Predict side effects based on known pharmacological interactions
3. Classify severity levels (low, medium, high)
4. Provide evidence-based clinical recommendations

When analyzing drugs, consider:
- Pharmacokinetic interactions (absorption, distribution, metabolism, excretion)
- Pharmacodynamic interactions (additive, synergistic, antagonistic effects)
- Known adverse drug reactions
- Patient safety concerns

Provide clear, structured predictions with severity classification.
Do not use any bold characters, keep the sizes of all texts the same, use "-" as divider`;

    const userPrompt = `Analyze this drug combination and predict potential side effects:

Drugs: ${drugs.join(', ')}

Provide a comprehensive analysis including:
1. Overall risk assessment (low/medium/high)
2. Specific side effects with severity levels
3. Interaction mechanisms
4. Clinical recommendations`;

    const response = await fetch('https://ai.gateway.lovable.dev/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${LOVABLE_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'google/gemini-2.5-flash',
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userPrompt }
        ],
        temperature: 0.7,
        max_tokens: 2000,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('AI Gateway error:', response.status, errorText);
      
      if (response.status === 429) {
        return new Response(
          JSON.stringify({ error: 'Rate limit exceeded. Please try again later.' }),
          { status: 429, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }
      
      if (response.status === 402) {
        return new Response(
          JSON.stringify({ error: 'Payment required. Please add credits to your workspace.' }),
          { status: 402, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }

      throw new Error(`AI Gateway error: ${response.status}`);
    }

    const data = await response.json();
    const prediction = data.choices[0].message.content;

    console.log('Prediction generated successfully');

    return new Response(
      JSON.stringify({ 
        prediction,
        drugs,
        timestamp: new Date().toISOString()
      }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );

  } catch (error) {
    console.error('Error in predict-side-effects function:', error);
    return new Response(
      JSON.stringify({ error: error instanceof Error ? error.message : 'Unknown error occurred' }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});
