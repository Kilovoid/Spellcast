const fileInput = document.getElementById('fileInput') as HTMLInputElement;
const wordRows = document.getElementById('wordRows') as HTMLDivElement;

if(fileInput && wordRows) {
    fileInput.addEventListener('change', async() => {
        const file = fileInput.files?.[0];
        if (!file) { return; }

        const content = await file.text();
        const words = content.split(/\r?\n/).map(line => line.trim()).filter(line => line !== '');

        renderWords(wordRows, words);
    });
}

function renderWords(container: HTMLElement, words: string[]) : void {
    container.replaceChildren();

    for (const word of words) {
        const row = document.createElement('div');
        row.className = 'row';

        const label = document.createElement('label');
        label.textContent = `${word}`;

        const input = document.createElement('input');
        input.type = 'text';
        label.append(input);

        const button = document.createElement('button');
        button.type = 'button';
        button.textContent = 'Проверить';

        const mark = document.createElement('span');
        mark.textContent = '✔';
        mark.hidden = true;

        button.addEventListener('click', () => {
            mark.hidden=false;
        });

        row.append(label, mark, button);
        container.append(row);
    }
}