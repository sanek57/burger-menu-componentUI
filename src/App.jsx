import { useState } from 'react';
import './App.css';
import Menu from './Menu/Menu';

function App() {
  const [menuActive, setMenuActive] = useState(false);

  const items = [
    {
      value: 'Main',
      href: '/main',
      icon: 'anchor',
    },
    {
      value: 'Service',
      href: '/service',
      icon: 'api',
    },
    {
      value: 'Shop',
      href: '/shop',
      icon: 'android',
    },
    {
      value: 'About us',
      href: '/about',
      icon: 'android',
    },
  ];

  return (
    <div className='app'>
      <nav>
        <div className='burger-btn' onClick={() => setMenuActive(!menuActive)}>
          <span></span>
        </div>
      </nav>
      <main>
        <p>
          Lorem ipsum dolor, sit amet consectetur adipisicing elit. Ea
          necessitatibus voluptatum rem dolor perspiciatis obcaecati quas vero
          sit, similique, blanditiis, deleniti praesentium perferendis
          voluptatibus pariatur in dolorum iste quod a excepturi nostrum quidem
          quibusdam deserunt quo. At ab, veniam necessitatibus dolores nulla
          deleniti neque id quo odit nam repellendus voluptatem reiciendis
          dolore expedita obcaecati mollitia. Nisi debitis magnam eaque corrupti
          incidunt quisquam, adipisci sit reiciendis, atque sed ratione unde
          laudantium tenetur neque eligendi vel odit aspernatur. Repellat natus
          magni, delectus cumque iure eius dolore optio officia ratione fuga aut
          nihil. Dolorem est magnam qui voluptate fuga atque quae animi
          expedita? Minima iste corrupti doloribus laboriosam reprehenderit odit
          enim, dolor facere id ipsum quis. Repudiandae aliquid animi quidem
          fugiat amet sapiente eaque at delectus cumque, minima autem. Ipsum
          soluta praesentium enim cupiditate iure velit tempora sint recusandae,
          eos fugiat distinctio doloribus totam laboriosam vitae animi, minima
          at necessitatibus ea alias veritatis placeat ipsam magni
          exercitationem earum. Necessitatibus, commodi! Dicta adipisci officia
          at nisi totam. Et commodi voluptatum odio. Numquam maiores libero
          earum voluptatem itaque assumenda reiciendis, quidem aspernatur
          tempora dignissimos quis quos delectus fugiat cumque nesciunt
          voluptate facilis eligendi, sunt repudiandae consectetur culpa.
          Cupiditate quae omnis, aspernatur voluptatum odit dolores hic.
        </p>
        <p>
          Lorem ipsum dolor, sit amet consectetur adipisicing elit. Ea
          necessitatibus voluptatum rem dolor perspiciatis obcaecati quas vero
          sit, similique, blanditiis, deleniti praesentium perferendis
          voluptatibus pariatur in dolorum iste quod a excepturi nostrum quidem
          quibusdam deserunt quo. At ab, veniam necessitatibus dolores nulla
          deleniti neque id quo odit nam repellendus voluptatem reiciendis
          dolore expedita obcaecati mollitia. Nisi debitis magnam eaque corrupti
          incidunt quisquam, adipisci sit reiciendis, atque sed ratione unde
          laudantium tenetur neque eligendi vel odit aspernatur. Repellat natus
          magni, delectus cumque iure eius dolore optio officia ratione fuga aut
          nihil. Dolorem est magnam qui voluptate fuga atque quae animi
          expedita? Minima iste corrupti doloribus laboriosam reprehenderit odit
          enim, dolor facere id ipsum quis. Repudiandae aliquid animi quidem
          fugiat amet sapiente eaque at delectus cumque, minima autem. Ipsum
          soluta praesentium enim cupiditate iure velit tempora sint recusandae,
          eos fugiat distinctio doloribus totam laboriosam vitae animi, minima
          at necessitatibus ea alias veritatis placeat ipsam magni
          exercitationem earum. Necessitatibus, commodi! Dicta adipisci officia
          at nisi totam. Et commodi voluptatum odio. Numquam maiores libero
          earum voluptatem itaque assumenda reiciendis, quidem aspernatur
          tempora dignissimos quis quos delectus fugiat cumque nesciunt
          voluptate facilis eligendi, sunt repudiandae consectetur culpa.
          Cupiditate quae omnis, aspernatur voluptatum odit dolores hic.
        </p>
        <p>
          Lorem ipsum dolor, sit amet consectetur adipisicing elit. Ea
          necessitatibus voluptatum rem dolor perspiciatis obcaecati quas vero
          sit, similique, blanditiis, deleniti praesentium perferendis
          voluptatibus pariatur in dolorum iste quod a excepturi nostrum quidem
          quibusdam deserunt quo. At ab, veniam necessitatibus dolores nulla
          deleniti neque id quo odit nam repellendus voluptatem reiciendis
          dolore expedita obcaecati mollitia. Nisi debitis magnam eaque corrupti
          incidunt quisquam, adipisci sit reiciendis, atque sed ratione unde
          laudantium tenetur neque eligendi vel odit aspernatur. Repellat natus
          magni, delectus cumque iure eius dolore optio officia ratione fuga aut
          nihil. Dolorem est magnam qui voluptate fuga atque quae animi
          expedita? Minima iste corrupti doloribus laboriosam reprehenderit odit
          enim, dolor facere id ipsum quis. Repudiandae aliquid animi quidem
          fugiat amet sapiente eaque at delectus cumque, minima autem. Ipsum
          soluta praesentium enim cupiditate iure velit tempora sint recusandae,
          eos fugiat distinctio doloribus totam laboriosam vitae animi, minima
          at necessitatibus ea alias veritatis placeat ipsam magni
          exercitationem earum. Necessitatibus, commodi! Dicta adipisci officia
          at nisi totam. Et commodi voluptatum odio. Numquam maiores libero
          earum voluptatem itaque assumenda reiciendis, quidem aspernatur
          tempora dignissimos quis quos delectus fugiat cumque nesciunt
          voluptate facilis eligendi, sunt repudiandae consectetur culpa.
          Cupiditate quae omnis, aspernatur voluptatum odit dolores hic.
        </p>
        <p>
          Lorem ipsum dolor, sit amet consectetur adipisicing elit. Ea
          necessitatibus voluptatum rem dolor perspiciatis obcaecati quas vero
          sit, similique, blanditiis, deleniti praesentium perferendis
          voluptatibus pariatur in dolorum iste quod a excepturi nostrum quidem
          quibusdam deserunt quo. At ab, veniam necessitatibus dolores nulla
          deleniti neque id quo odit nam repellendus voluptatem reiciendis
          dolore expedita obcaecati mollitia. Nisi debitis magnam eaque corrupti
          incidunt quisquam, adipisci sit reiciendis, atque sed ratione unde
          laudantium tenetur neque eligendi vel odit aspernatur. Repellat natus
          magni, delectus cumque iure eius dolore optio officia ratione fuga aut
          nihil. Dolorem est magnam qui voluptate fuga atque quae animi
          expedita? Minima iste corrupti doloribus laboriosam reprehenderit odit
          enim, dolor facere id ipsum quis. Repudiandae aliquid animi quidem
          fugiat amet sapiente eaque at delectus cumque, minima autem. Ipsum
          soluta praesentium enim cupiditate iure velit tempora sint recusandae,
          eos fugiat distinctio doloribus totam laboriosam vitae animi, minima
          at necessitatibus ea alias veritatis placeat ipsam magni
          exercitationem earum. Necessitatibus, commodi! Dicta adipisci officia
          at nisi totam. Et commodi voluptatum odio. Numquam maiores libero
          earum voluptatem itaque assumenda reiciendis, quidem aspernatur
          tempora dignissimos quis quos delectus fugiat cumque nesciunt
          voluptate facilis eligendi, sunt repudiandae consectetur culpa.
          Cupiditate quae omnis, aspernatur voluptatum odit dolores hic.
        </p>
        <p>
          Lorem ipsum dolor, sit amet consectetur adipisicing elit. Ea
          necessitatibus voluptatum rem dolor perspiciatis obcaecati quas vero
          sit, similique, blanditiis, deleniti praesentium perferendis
          voluptatibus pariatur in dolorum iste quod a excepturi nostrum quidem
          quibusdam deserunt quo. At ab, veniam necessitatibus dolores nulla
          deleniti neque id quo odit nam repellendus voluptatem reiciendis
          dolore expedita obcaecati mollitia. Nisi debitis magnam eaque corrupti
          incidunt quisquam, adipisci sit reiciendis, atque sed ratione unde
          laudantium tenetur neque eligendi vel odit aspernatur. Repellat natus
          magni, delectus cumque iure eius dolore optio officia ratione fuga aut
          nihil. Dolorem est magnam qui voluptate fuga atque quae animi
          expedita? Minima iste corrupti doloribus laboriosam reprehenderit odit
          enim, dolor facere id ipsum quis. Repudiandae aliquid animi quidem
          fugiat amet sapiente eaque at delectus cumque, minima autem. Ipsum
          soluta praesentium enim cupiditate iure velit tempora sint recusandae,
          eos fugiat distinctio doloribus totam laboriosam vitae animi, minima
          at necessitatibus ea alias veritatis placeat ipsam magni
          exercitationem earum. Necessitatibus, commodi! Dicta adipisci officia
          at nisi totam. Et commodi voluptatum odio. Numquam maiores libero
          earum voluptatem itaque assumenda reiciendis, quidem aspernatur
          tempora dignissimos quis quos delectus fugiat cumque nesciunt
          voluptate facilis eligendi, sunt repudiandae consectetur culpa.
          Cupiditate quae omnis, aspernatur voluptatum odit dolores hic.
        </p>
        <p>
          Lorem ipsum dolor, sit amet consectetur adipisicing elit. Ea
          necessitatibus voluptatum rem dolor perspiciatis obcaecati quas vero
          sit, similique, blanditiis, deleniti praesentium perferendis
          voluptatibus pariatur in dolorum iste quod a excepturi nostrum quidem
          quibusdam deserunt quo. At ab, veniam necessitatibus dolores nulla
          deleniti neque id quo odit nam repellendus voluptatem reiciendis
          dolore expedita obcaecati mollitia. Nisi debitis magnam eaque corrupti
          incidunt quisquam, adipisci sit reiciendis, atque sed ratione unde
          laudantium tenetur neque eligendi vel odit aspernatur. Repellat natus
          magni, delectus cumque iure eius dolore optio officia ratione fuga aut
          nihil. Dolorem est magnam qui voluptate fuga atque quae animi
          expedita? Minima iste corrupti doloribus laboriosam reprehenderit odit
          enim, dolor facere id ipsum quis. Repudiandae aliquid animi quidem
          fugiat amet sapiente eaque at delectus cumque, minima autem. Ipsum
          soluta praesentium enim cupiditate iure velit tempora sint recusandae,
          eos fugiat distinctio doloribus totam laboriosam vitae animi, minima
          at necessitatibus ea alias veritatis placeat ipsam magni
          exercitationem earum. Necessitatibus, commodi! Dicta adipisci officia
          at nisi totam. Et commodi voluptatum odio. Numquam maiores libero
          earum voluptatem itaque assumenda reiciendis, quidem aspernatur
          tempora dignissimos quis quos delectus fugiat cumque nesciunt
          voluptate facilis eligendi, sunt repudiandae consectetur culpa.
          Cupiditate quae omnis, aspernatur voluptatum odit dolores hic.
        </p>
      </main>
      <Menu
        active={menuActive}
        setActive={setMenuActive}
        header={'Burger menu'}
        items={items}
      />
    </div>
  );
}

export default App;
