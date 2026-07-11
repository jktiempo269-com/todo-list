  let tasks = [];

    const taskInput = document.getElementById('taskInput');
    const startInput = document.getElementById('startInput');
    const endInput = document.getElementById('endInput');
    const taskList = document.getElementById('taskList');
    const countEl = document.getElementById('count');

    function addTask() {
        const text = taskInput.value.trim();
        if (text === '') return;
        tasks.push({
            text: text,
            done: false,
            start: startInput.value || '',
            end: endInput.value || ''
        });
        taskInput.value = '';
        startInput.value = '';
        endInput.value = '';
        render();
    }

    function updateStart(index, value) {
        tasks[index].start = value;
    }

    function updateEnd(index, value) {
        tasks[index].end = value;
    }

    function toggleTask(index) {
        tasks[index].done = !tasks[index].done;
        render();
    }

    function removeTask(index) {
        tasks.splice(index, 1);
        render();
    }

    function render() {
        taskList.innerHTML = '';

        if (tasks.length === 0) {
            taskList.innerHTML = '<li class="empty">No tasks yet</li>';
        } else {
            tasks.forEach((task, index) => {
                const li = document.createElement('li');
                if (task.done) li.classList.add('done');

                const checkbox = document.createElement('input');
                checkbox.type = 'checkbox';
                checkbox.checked = task.done;
                checkbox.onchange = () => toggleTask(index);

                const info = document.createElement('div');
                info.className = 'task-info';

                const span = document.createElement('span');
                span.className = 'text';
                span.textContent = task.text;

                const timeRow = document.createElement('span');
                timeRow.className = 'time';

                const startField = document.createElement('input');
                startField.type = 'time';
                startField.value = task.start;
                startField.onchange = (e) => updateStart(index, e.target.value);

                const arrow = document.createElement('span');
                arrow.className = 'arrow';
                arrow.textContent = '→';

                const endField = document.createElement('input');
                endField.type = 'time';
                endField.value = task.end;
                endField.onchange = (e) => updateEnd(index, e.target.value);

                timeRow.appendChild(startField);
                timeRow.appendChild(arrow);
                timeRow.appendChild(endField);

                info.appendChild(span);
                info.appendChild(timeRow);

                const removeBtn = document.createElement('button');
                removeBtn.className = 'remove';
                removeBtn.textContent = '✕';
                removeBtn.onclick = () => removeTask(index);

                li.appendChild(checkbox);
                li.appendChild(info);
                li.appendChild(removeBtn);
                taskList.appendChild(li);
            });
        }

        const remaining = tasks.filter(t => !t.done).length;
        countEl.textContent = tasks.length === 0
            ? ''
            : `${remaining} of ${tasks.length} remaining`;
    }

    taskInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') addTask();
    });

    render();