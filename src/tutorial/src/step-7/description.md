# Liste Render Etme {#list-rendering}

`v-for` yönergesini (directive) kullanarak kaynak diziye göre bir element listesi render edebiliriz:

```vue-html
<ul>
  <li v-for="todo in todos" :key="todo.id">
    {{ todo.text }}
  </li>
</ul>
```

Burada `todo`, döngüde o anda işlenen dizi elemanını temsil eden yerel bir değişkendir. Bu değişkenin kapsamı bir fonksiyonun kapsamına benzer. Değişkene yalnızca `v-for` yönergesinin kullanıldığı elementte veya bu elementin içinde erişebilirsiniz.

Ayrıca her görev nesnesine benzersiz bir `id` verdiğimize ve bu değeri ilgili `<li>` elementinin <a target="_blank" href="/api/built-in-special-attributes.html#key">özel `key` niteliğine</a> bağladığımıza dikkat edin. `key` sayesinde Vue her `<li>` elementini karşılık geldiği nesnenin dizideki konumuna göre doğru yere taşıyabilir.

Listeyi iki şekilde güncelleyebilirsiniz:

1. Kaynak dizi üzerinde [diziyi değiştiren metotları](https://stackoverflow.com/questions/9009879/which-javascript-array-functions-are-mutating) çağırın:

   <div class="composition-api">

   ```js
   todos.value.push(newTodo)
   ```

     </div>
     <div class="options-api">

   ```js
   this.todos.push(newTodo)
   ```

   </div>

2. Dizinin yerine yeni bir dizi koyun:

   <div class="composition-api">

   ```js
   todos.value = todos.value.filter(/* ... */)
   ```

     </div>
     <div class="options-api">

   ```js
   this.todos = this.todos.filter(/* ... */)
   ```

   </div>

Burada basit bir yapılacaklar listemiz var. Listeyi çalışır hâle getirmek için `addTodo()` ve `removeTodo()` metotlarının içini doldurmayı deneyin!

`v-for` hakkındaki ayrıntıları rehberin <a target="_blank" href="/guide/essentials/list.html">Liste Render Etme</a> bölümünde bulabilirsiniz.
