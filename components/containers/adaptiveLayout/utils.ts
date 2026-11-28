export type Size = {width: number, height: number}

export function fitsContainer(container: Size, contained: Size | undefined): boolean{
  return container.width > (contained?.width ?? Infinity) && container.height > (contained?.height ?? Infinity);
}