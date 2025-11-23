import { effect } from 'alien-signals';
import { count } from '../store';

export class MyCounter extends HTMLElement {
  private dispose?: () => void;

  constructor() {
    super();
    // Shadow DOM を有効化
    this.attachShadow({ mode: 'open' });
  }

  connectedCallback() {
    this.render();
    const root = this.shadowRoot;
    if (!root) return;

    // 1. リアクティブな更新 (Signals)
    // countの値が変わるたびに、この中の処理が自動で走る
    this.dispose = effect(() => {
      const display = root.querySelector('#val');
      if (display) {
        display.textContent = String(count());
      }
    });

    // 2. イベント登録
    // ボタンを押したら count を増やす
    root.querySelector('button')?.addEventListener('click', () => {
      count(count() + 1);
    });
  }

  disconnectedCallback() {
    // コンポーネントが消える時に監視を停止（メモリリーク防止）
    this.dispose?.();
  }

  render() {
    if (!this.shadowRoot) return;

    // HTMLとCSSを定義
    this.shadowRoot.innerHTML = `
      <style>
        :host {
          display: inline-block;
          border: 1px solid #ddd;
          padding: 1rem;
          border-radius: 8px;
          font-family: sans-serif;
        }
        button {
          margin-top: 8px;
          cursor: pointer;
        }
      </style>

      <div>
        Count: <strong id="val">0</strong>
      </div>
      <button>+1</button>
    `;
  }
}

customElements.define('my-counter', MyCounter);
