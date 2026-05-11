/* exported createElement, render */

function createTextElement(text) {
  return {
    type: 'TEXT',
    props: {
      nodeValue: text,
      children: [],
    },
  };
}

/**
 * JSX를 객체(Virtual DOM)로 변환하는 함수
 * @param {string|Function} type - 태그 이름 또는 컴포넌트 함수
 * @param {Object|null} props - 속성 객체
 * @param {...any} children - 자식 요소들
 */

function createElement(type, props, ...children) {
  return {
    type,
    props: {
      ...props,
      children: children
        .flat()
        .map((child) => (typeof child === 'object' ? child : createTextElement(child))),
    },
  };
}

// 버츄얼 돔 객체 받아서 실제 DOM 노드를 생성하고 화면에 붙이는 함수.
function render(element, root) {
  // 노드 생성
  const dom =
    element.type === 'TEXT' ? document.createTextNode(null) : document.createElement(element.type);

  // 속성 부여
  Object.keys(element.props)
    .filter((key) => key !== 'children')
    .forEach((key) => {
      dom[key] = element.props[key];
    });

  // 자식 노드 재귀 호출
  element.props.children.forEach((child) => {
    render(child, dom);
  });

  // 최종 렌더링
  root.appendChild(dom);
}
