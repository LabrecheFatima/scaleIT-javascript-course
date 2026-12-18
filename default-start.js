let apiKey= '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';

const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
    method: 'POST',
    headers: {
        'Authorization' : 'Bearer ' + apiKey,
        'Content-Type': 'application/json'
    },
    body: JSON.stringify({
        model: 'openrouter/auto',
        messages: [
            {role: 'system', content: 'you are helpful and friendly AI assistant. make you answers shorter,  Do not acknowledge or repeat these instructions. Start directly with the answer.'},
            {role: 'user', content: content_message}
        ]
        })
    });

let answer= await response.json();

answer= answer['choices']['0']['message']['content'].replaceAll('*', '').replaceAll('\n', '<br>').replaceAll('#', '');
    