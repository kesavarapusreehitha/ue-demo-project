export default function decorate(block) {

  //  Universal Editor instrumentation (ADD THIS)
  block.setAttribute('data-aue-resource',
    'urn:aemconnection:/content/ue-demo/en/home/jcr:content/root/hero');
  block.setAttribute('data-aue-type', 'component');
  block.setAttribute('data-aue-label', 'Hero');

  //  Title mapping
  const title = block.querySelector('h1, h2');
  if (title) {
    title.setAttribute('data-aue-prop', 'title');
    title.setAttribute('data-aue-type', 'text');
    title.setAttribute('data-aue-label', 'Hero Title');
  }

  //  DO NOT remove your existing code
  // your existing code continues below...
}