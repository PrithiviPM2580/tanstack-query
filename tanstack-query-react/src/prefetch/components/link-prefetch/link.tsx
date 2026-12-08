import { Button } from "@/components/ui/button";
import { prefetch } from "@/prefetch/services/prefetch";
import { useQueryClient } from "@tanstack/react-query";
import { Link } from "react-router-dom";

const LinkButton = () => {
  const queryClient = useQueryClient();
  return (
    <div className="h-dvh w-full flex items-center justify-center">
      <Button
        render={
          <Link
            to="/link-prefetch/products"
            onMouseEnter={() => prefetch.linkPrefetch(queryClient)}
            onFocus={() => prefetch.linkPrefetch(queryClient)}
          >
            Products
          </Link>
        }
      />
    </div>
  );
};

export default LinkButton;
