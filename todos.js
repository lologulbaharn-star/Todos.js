let todos = [];
const findTodos = async () => {
    try {
         const result = await fetch('https://jsonplaceholder.typicode.com/todos');
         const todos = await result.json(); 
         console.log(todos);

        console.log(getAllItems(todos));
        console.log(getItemById(todos));r
        console.log(getItemsCount(todos));
        console.log(getMappedValues(todos));
        console.log(getFilteredItems(todos));
        console.log(hasAnyMatchingItem(todos));
        console.log(areAllItemsMatching(todos));
        console.log(getSortedItems(todos));
        console.log(getReducedValue(todos));
        console.log(getModifiedItems(todos));

    } catch (error) {
        console.log("error");
    }
}

findTodos();


// 1. ترجع كل الداتا بدون تعديل
const getAllItems = (data) => {
    return data;
};

// 2. ترجع عنصر واحد حسب id
const getItemById = (data, id) => {
    return data.find(item => item.id === id);
};

// 3. ترجع عدد العناصر
const getItemsCount = (data) => {
    return data.length;
};

// 4. نصؤترجع مصفوفة جديدة بقيمة وحدة من كل عنصر ل(مثل name / title)
const getMappedValues = (data) => {
    return data.map(item => item.title);
};

// 5. ترجع العناصر بعد تطبيق شرط(مثل completed === true)
const getFilteredItems = (data) => {
    return data.filter(item => item.completed === true);
};

// 6. ترجع true   اذا يوجد عنصر يحقق شرط
const hasAnyMatchingItem = (data) => {
    return data.some(item => item.userId === 1);
};

// 7. ترجع true   اذا كل العناصر تحقق شرط             
const areAllItemsMatching = (data) => {
    return data.every(item => item.completed === true);
};

// 8.  ترجع الداتا مرتبة (تصاعدي او تنازلي)
const getSortedItems = (data) => {
    // نستخدم النسخة [...] لكي لا نغير الترتيب في المصفوفة الأصلية
    return [...data].sort((a, b) => a.title.localeCompare(b.title));
};

// 9. ترجع قيمة محسوبة بأستخدام reduce(مثل:عدد العناصر المكتملة)
const getReducedValue = (data) => {
    return data.reduce((count, item) => {
        return item.completed ? count + 1 : count;
    }, 0);
};

// 10. ترجع داتا جديدة بعد تعديل قيمة معينة (بدون التعديل على الاصل)
const getModifiedItems = (data) => {
    return data.map(item => ({
        ...item,
        title: item.title.toUpperCase()
    }));
};