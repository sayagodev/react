import { CustomBreadcrumbs } from "@/components/custom/CustomBreadcrumbs";
import { CustomJumbotron } from "@/components/custom/CustomJumbotron";
import { SearchHerosAction } from "@/heroes/actions/search-heros.action";
import { HeroGrid } from "@/heroes/components/HeroGrid";
import { HeroStats } from "@/heroes/components/HeroStats";
import { useQuery } from "@tanstack/react-query";
import { useSearchParams } from "react-router";
import { SearchControls } from "./ui/SearchControls";

export const SearchPage = () => {
  const [searchParams] = useSearchParams()

  const name = searchParams.get("name") ?? undefined;
  const strength = searchParams.get("strength") ?? undefined;

  const { data: heroes = [] } = useQuery({
    queryKey: ["search", { name, strength }],
    queryFn: () => SearchHerosAction({ name, strength }),
    staleTime: 1000 * 60 * 5,
  })

  return (
    <>

      {/* Header */}
      <CustomJumbotron title="Busqueda de héroes" description="Descubre, explora y administra super héroes y villanos" />

      <CustomBreadcrumbs currentPage={"Buscador de héroes"}
      // breadcrumbs={
      //   [
      //     { label: 'Home', to: "/" },
      //     { label: 'Home2', to: "/" },
      //     { label: 'Home3', to: "/" }
      //   ]
      // } 
      />

      {/* Hero stats */}
      <HeroStats />

      {/* Filter search */}
      <SearchControls />

      {/* Heroes Grid */}
      <HeroGrid heroes={heroes} />
    </>
  )
}

export default SearchPage;
