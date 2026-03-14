function ListItem({ products }: any) {
  const listItems = products.map((product: any) => (
    <li key={product.id}>{product.title}</li>
  ));

  return <ul>{listItems}</ul>;
}

export default ListItem;
